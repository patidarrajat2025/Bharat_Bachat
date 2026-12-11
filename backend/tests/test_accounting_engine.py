import unittest
from datetime import date
from app.accounting_engine import to_minor, from_minor, simple_interest_minor, allocate_kist_payment, profit_components, profit_minor, monthly_overdue_penalty_minor, assert_idempotent_match, allocate_minor, net_profit_from_buckets_minor, financial_feed_source_key, bc_penalty_chargeable_days, allocate_emi_cycle_coverage, repayment_due_cycle_allocations

class AccountingEngineTests(unittest.TestCase):
    def test_kist_partial_payment_and_bulk_cap_are_exact(self):
        partial = allocate_kist_payment(50000, 20000, 15000)
        self.assertEqual(partial, {'posted_minor':15000,'cumulative_minor':35000,'remaining_minor':15000,'status':'partial'})
        capped = allocate_kist_payment(50000, 45000, 10000, cap_to_remaining=True)
        self.assertEqual(capped, {'posted_minor':5000,'cumulative_minor':50000,'remaining_minor':0,'status':'paid'})
        with self.assertRaises(ValueError):
            allocate_kist_payment(50000, 45000, 10000)

    def test_simple_interest_uses_integer_paise(self):
        self.assertEqual(simple_interest_minor(10_000_000, '2', 1), 200_000)
        self.assertEqual(simple_interest_minor(10_000_000, '2.5', 3), 750_000)
        self.assertEqual(simple_interest_minor(100, '2', 1), 2)
        with self.assertRaises(ValueError):
            simple_interest_minor(-100, '2', 1)

    def test_paise_rounding_is_explicit(self):
        self.assertEqual(to_minor('1.005'), 101)
        self.assertEqual(from_minor(101), from_minor(101))
        with self.assertRaises(ValueError): to_minor('NaN')

    def test_profit_excludes_principal_and_counts_tagged_interest_once(self):
        rows = [
            {'type':'loan_repayment','amount':'1100','principal_repaid':'1000','interest':'100','loan_interest_collected':'100'},
            {'type':'interest','account':'bank','amount':'20'},
            {'type':'penalty','payment_category':'loan','amount':'5','loan_penalty_collected':'5'},
            {'type':'contribution','amount':'500'},
            {'type':'loan_disbursement','amount':'-1000'},
        ]
        self.assertEqual(profit_minor(rows, [{'amount':'10'}]), 11500)  # expenses reduce earned profit only

    def test_expenses_reduce_profit_without_touching_contributed_principal(self):
        net = profit_minor([{'type':'interest','account':'cash','amount':'25','amount_minor':2500}], [{'amount':'20','amount_minor':2000}])
        self.assertEqual(net, 500)
        self.assertEqual(net_profit_from_buckets_minor(bank_interest=25, expenses=20), 500)
        # BC contributions are excluded from the profit pool and remain untouched.
        self.assertEqual(profit_minor([{'type':'contribution','amount':'1000'}], [{'amount':'20'}]), -2000)

    def test_reversal_offsets_original_interest_profit(self):
        original = {'type':'interest','account':'bank','amount':'25','amount_minor':2500}
        reversal = {'type':'reversal','original_type':'interest','reversal_of':'tx-1',
                    'account':'bank','amount':'-25','amount_minor':-2500,'interest':-25}
        self.assertEqual(profit_components(original)['income_total'], 2500)
        self.assertEqual(profit_components(reversal)['income_total'], -2500)
        self.assertEqual(profit_minor([original, reversal], []), 0)

    def test_reversal_offsets_minor_component_fields(self):
        original = {'type':'loan_repayment','amount':110,'amount_minor':11000,
                    'loan_interest_collected':10,'loan_interest_minor':1000,
                    'loan_penalty_collected':2,'loan_penalty_minor':200}
        reversal = {'type':'reversal','original_type':'loan_repayment','reversal_of':'tx-3',
                    'amount':-112,'amount_minor':-11200,'loan_interest_collected':-10,
                    'loan_interest_minor':-1000,'loan_penalty_collected':-2,'loan_penalty_minor':-200}
        self.assertEqual(profit_components(original)['income_total'], 1200)
        self.assertEqual(profit_components(reversal)['income_total'], -1200)
        self.assertEqual(profit_minor([original, reversal], []), 0)

    def test_misc_income_is_classified_but_excluded_from_strict_profit(self):
        original = {'type':'misc_income','amount':'75','amount_minor':7500}
        reversal = {'type':'reversal','original_type':'misc_income','reversal_of':'tx-2',
                    'amount':'-75','amount_minor':-7500}
        self.assertEqual(profit_components(original)['other_income'], 7500)
        self.assertEqual(profit_components(reversal)['other_income'], -7500)
        self.assertEqual(profit_components(original)['income_total'], 0)
        self.assertEqual(profit_minor([original, reversal], []), 0)
        self.assertEqual(net_profit_from_buckets_minor(other_income=75), 0)

    def test_penalty_category_overrides_legacy_misfiled_component(self):
        loan_penalty = profit_components({'type':'penalty','amount':'10','amount_minor':1000,
                                          'penalty_category':'loan','other_penalty':'10'})
        self.assertEqual(loan_penalty['loan_penalties'], 1000)
        self.assertEqual(loan_penalty['other_penalties'], 0)
        bc_penalty = profit_components({'type':'penalty','amount':'10','amount_minor':1000,
                                        'penalty_category':'bc','other_penalty':'10'})
        self.assertEqual(bc_penalty['bc_penalties'], 1000)
        self.assertEqual(bc_penalty['other_penalties'], 0)

    def test_unknown_positive_transaction_is_not_silently_profit(self):
        self.assertEqual(profit_components({'type':'unrecognized_legacy_type','amount':'500'})['income_total'], 0)
        self.assertEqual(profit_components({'type':'misc_income','amount':'5'})['other_income'], 500)
        self.assertEqual(profit_components({'type':'misc_income','amount':'5'})['income_total'], 0)

    def test_legacy_penalty_categories_and_no_double_count(self):
        self.assertEqual(profit_components({'type':'penalty','amount':'3','payment_category':'other'})['other_penalties'], 300)
        self.assertEqual(profit_components({'type':'penalty','amount':'3','loan_penalty_collected':'3','payment_category':'loan'})['income_total'], 300)

    def test_bank_interest_is_not_double_counted_from_legacy_other_interest_field(self):
        row = {'type':'interest','account':'bank','amount':'50','amount_minor':5000,
               'other_interest':'50','other_interest_minor':5000}
        parts = profit_components(row)
        self.assertEqual(parts['bank_interest'], 5000)
        self.assertEqual(parts['other_interest'], 0)
        self.assertEqual(parts['income_total'], 5000)

    def test_penalty_accrues_per_missed_cycle_and_not_origination_month(self):
        self.assertEqual(monthly_overdue_penalty_minor(date(2026,1,15), date(2026,2,10), 10, 100), 0)
        self.assertEqual(monthly_overdue_penalty_minor(date(2026,1,1), date(2026,3,12), 10, 100), (30+2)*100)

    def test_bc_penalty_has_ten_day_grace_period(self):
        self.assertEqual(bc_penalty_chargeable_days(10), 0)
        self.assertEqual(bc_penalty_chargeable_days(11), 1)
        self.assertEqual(bc_penalty_chargeable_days(15), 5)

    def test_bc_penalty_starts_the_day_after_configured_due_date(self):
        # The configured due date (normally day 10) is already the grace cutoff.
        # Day 11 is one overdue day, not eleven overdue days minus another grace window.
        self.assertEqual(bc_penalty_chargeable_days(1, 0), 1)
        self.assertEqual(bc_penalty_chargeable_days(8, 0), 8)

    def test_financial_feed_has_one_canonical_key_per_source(self):
        self.assertEqual(financial_feed_source_key("transaction", "abc123"), "tx:abc123")
        self.assertEqual(financial_feed_source_key("expense", "abc123"), "expense:abc123")

    def test_minor_component_fields_take_precedence_over_float_legacy_fields(self):
        row = {'type':'loan_repayment','amount':110,'amount_minor':11000,
               'loan_interest_collected':1.23,'loan_interest_minor':123,
               'principal_repaid':108.77}
        self.assertEqual(profit_components(row)['loan_interest'], 123)

    def test_share_profit_allocation_rounds_half_up_in_paise(self):
        self.assertEqual(allocate_minor(100, 1, 3), 33)
        self.assertEqual(allocate_minor(-100, 1, 3), -33)
        self.assertEqual(allocate_minor(100, 0, 3), 0)

    def test_idempotency_rejects_changed_amount_and_accepts_exact_retry(self):
        row = {'tenant_id':'tenant-a','member_id':'member-a','type':'contribution',
               'amount':100,'amount_minor':10000,'account':'cash','payment_category':'manual_contribution'}
        assert_idempotent_match(row, tenant_id='tenant-a', member_id='member-a', typ='contribution',
                                amount_minor=10000, account='cash', extra={'payment_category':'manual_contribution'})
        with self.assertRaises(ValueError):
            assert_idempotent_match(row, tenant_id='tenant-a', member_id='member-a', typ='contribution',
                                    amount_minor=10001, account='cash', extra={})

    def test_idempotency_rejects_changed_penalty_category(self):
        row = {'tenant_id':'tenant-a','member_id':'member-a','type':'penalty',
               'amount':10,'amount_minor':1000,'account':'cash','payment_category':'other','penalty_category':'bc'}
        with self.assertRaises(ValueError):
            assert_idempotent_match(row, tenant_id='tenant-a', member_id='member-a', typ='penalty',
                                    amount_minor=1000, account='cash', extra={'penalty_category':'loan'})

    def test_idempotency_preserves_original_requested_amount_when_bulk_payment_is_capped(self):
        row = {'tenant_id':'tenant-a','member_id':'member-a','type':'contribution',
               'amount':200,'amount_minor':20000,'idempotency_amount_minor':50000,'account':'cash'}
        assert_idempotent_match(row, tenant_id='tenant-a', member_id='member-a', typ='contribution',
                                amount_minor=50000, account='cash', extra={})
        with self.assertRaises(ValueError):
            assert_idempotent_match(row, tenant_id='tenant-a', member_id='member-a', typ='contribution',
                                    amount_minor=10000, account='cash', extra={})

if __name__ == '__main__': unittest.main()


def test_contractual_loan_interest_accrues_cumulatively_and_caps_at_tenure():
    from app.accounting_engine import contractual_interest_accrued_minor
    # ₹50,000 at 2% monthly for 5 months = ₹5,000 contractual interest.
    total = 500000
    assert contractual_interest_accrued_minor(total, 1, 5) == 100000
    assert contractual_interest_accrued_minor(total, 3, 5) == 300000
    assert contractual_interest_accrued_minor(total, 5, 5) == total
    assert contractual_interest_accrued_minor(total, 9, 5) == total
    assert contractual_interest_accrued_minor(total, 0, 5) == 0


def test_early_full_settlement_waives_future_month_interest():
    from app.accounting_engine import loan_settlement_is_complete
    expected_full_tenure_interest = 500000  # ₹5,000 for 10 months
    current_month_interest = 50000  # ₹500 accrued through settlement month
    principal_outstanding = 1000000  # ₹10,000 principal in paise
    # Paying the principal and current-month interest closes early; future interest is waived.
    assert loan_settlement_is_complete(0, current_month_interest, current_month_interest)
    # Full principal with an unpaid portion of accrued interest must not close.
    assert not loan_settlement_is_complete(0, current_month_interest, current_month_interest - 1)
    # A loan with any principal left remains open even when interest is fully paid.
    assert not loan_settlement_is_complete(1, current_month_interest, current_month_interest)
    # Full-tenure settlement still closes when all contractual interest has been paid.
    assert loan_settlement_is_complete(0, expected_full_tenure_interest, expected_full_tenure_interest)

class RepaymentDueCycleCompatibilityTests(unittest.TestCase):
    def test_explicit_cycle_coverage_is_preferred(self):
        rows = repayment_due_cycle_allocations(
            {"emi_months_covered": [{"due_month": "2026-12", "amount_minor": 550000}],
             "emi_month": "2026-11", "payment_month": "2026-12"},
            550000, "2026-12-10")
        self.assertEqual(rows, [{"due_month": "2026-12", "amount_minor": 550000, "date": "2026-12-10"}])

    def test_invalid_nonempty_coverage_falls_back_to_legacy_emi_month(self):
        rows = repayment_due_cycle_allocations(
            {"emi_months_covered": [{}], "emi_month": "2026-11"}, 550000, "2026-12-10")
        self.assertEqual(rows[0]["due_month"], "2026-12")
        self.assertEqual(rows[0]["amount_minor"], 550000)

    def test_legacy_payment_month_is_last_fallback(self):
        rows = repayment_due_cycle_allocations(
            {"emi_months_covered": [None], "payment_month": "2026-12"}, 550000, "2026-12-10")
        self.assertEqual(rows[0]["due_month"], "2026-12")

    def test_yogesh_soni_november_and_december_repayments_cover_their_due_cycles(self):
        transactions = [
            {
                "emi_months_covered": [{"emi_month": "2026-10", "due_month": "2026-11", "amount_minor": 550000}],
                "emi_month": "2026-10", "payment_month": "2026-11",
            },
            {
                "emi_months_covered": [{"emi_month": "2026-11", "due_month": "2026-12", "amount_minor": 550000}],
                "emi_month": "2026-11", "payment_month": "2026-12",
            },
        ]
        paid_by_due_month = {}
        for tx, paid_minor, date_key in zip(transactions, (550000, 550000), ("2026-11-10", "2026-12-10")):
            for allocation in repayment_due_cycle_allocations(tx, paid_minor, date_key):
                key = allocation["due_month"]
                paid_by_due_month[key] = paid_by_due_month.get(key, 0) + allocation["amount_minor"]
        self.assertEqual(paid_by_due_month, {"2026-11": 550000, "2026-12": 550000})


class LoanEmiCutoffTests(unittest.TestCase):
    def test_emi_cutoff_keeps_previous_month_through_due_day(self):
        from app.accounting_engine import loan_eligible_emi_months, loan_emi_month_key
        start = date(2026, 10, 1)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 11, 1), 10), 1)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 11, 10), 10), 1)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 11, 11), 10), 1)
        self.assertEqual(loan_emi_month_key(start, date(2026, 11, 10), 10), "2026-10")
        self.assertEqual(loan_emi_month_key(start, date(2026, 11, 11), 10), "2026-10")

    def test_emi_cutoff_handles_year_boundary_and_origination_month(self):
        from app.accounting_engine import loan_eligible_emi_months, loan_emi_month_key
        start = date(2026, 12, 20)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 12, 10), 10), 0)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 12, 11), 10), 1)
        self.assertEqual(loan_eligible_emi_months(start, date(2027, 1, 10), 10), 1)
        self.assertEqual(loan_emi_month_key(start, date(2027, 1, 10), 10), "2026-12")
        self.assertEqual(loan_emi_month_key(start, date(2027, 1, 11), 10), "2027-01")


class LoanEmiCoverageTests(unittest.TestCase):
    def test_payment_covering_two_months_is_allocated_to_oldest_due_cycles(self):
        coverage = allocate_emi_cycle_coverage(date(2026, 10, 1), 2, 150000, {}, 300000)
        self.assertEqual(coverage, [
            {"emi_month": "2026-10", "due_month": "2026-11", "amount_minor": 150000},
            {"emi_month": "2026-11", "due_month": "2026-12", "amount_minor": 150000},
        ])

    def test_partial_previous_cycle_is_filled_before_new_cycle(self):
        coverage = allocate_emi_cycle_coverage(date(2026, 10, 1), 2, 150000, {"2026-11": 75000}, 225000)
        self.assertEqual(coverage, [
            {"emi_month": "2026-10", "due_month": "2026-11", "amount_minor": 75000},
            {"emi_month": "2026-11", "due_month": "2026-12", "amount_minor": 150000},
        ])

class LoanEmiCutoffTests(unittest.TestCase):
    def test_first_emi_is_not_due_in_origination_month(self):
        from app.accounting_engine import loan_eligible_emi_months, loan_emi_month_key
        start = date(2026, 10, 11)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 10, 11), 10), 0)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 11, 10), 10), 1)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 11, 11), 10), 1)
        self.assertEqual(loan_emi_month_key(start, date(2026, 11, 10), 10), '2026-10')
        self.assertEqual(loan_emi_month_key(start, date(2026, 11, 11), 10), '2026-10')

    def test_due_date_boundary_for_loan_issued_on_october_11(self):
        from app.accounting_engine import loan_eligible_emi_months
        start = date(2026, 10, 11)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 11, 1), 10), 1)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 11, 10), 10), 1)
        self.assertEqual(loan_eligible_emi_months(start, date(2026, 11, 11), 10), 1)


def test_emi_cycle_does_not_advance_on_the_11th():
    from app.accounting_engine import loan_eligible_emi_months, loan_emi_month_key
    start = date(2026, 11, 5)
    # Both dates belong to the same EMI cycle; only the late penalty changes.
    assert loan_eligible_emi_months(start, date(2026, 12, 10), 10) == 1
    assert loan_eligible_emi_months(start, date(2026, 12, 11), 10) == 1
    assert loan_emi_month_key(start, date(2026, 12, 10), 10) == '2026-11'
    assert loan_emi_month_key(start, date(2026, 12, 11), 10) == '2026-11'
    # Disbursement month itself never creates a due EMI.
    assert loan_eligible_emi_months(start, date(2026, 11, 30), 10) == 0
