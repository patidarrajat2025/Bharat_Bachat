import type { User, Tenant, Member, Loan, Transaction } from './types';

const envBase = String(import.meta.env.VITE_API_BASE_URL || '').trim();
const host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
const protocol = typeof window !== 'undefined' ? window.location.protocol : 'http:';
const isPrivateHost = /^(localhost|127(?:\.\d{1,3}){3}|10(?:\.\d{1,3}){3}|192\.168(?:\.\d{1,3}){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2})$/.test(host);
// Local LAN fallback makes the same build usable from a phone without hard-coding
// localhost. Production deployments should always provide VITE_API_BASE_URL.
const envIsLocalhost = /https?:\/\/(localhost|127\.0\.0\.1)(?::\d+)?/i.test(envBase);
const BASE = (isPrivateHost && (!envBase || envIsLocalhost))
  ? `${protocol}//${host}:8080/api`
  : (envBase || `${protocol}//${host}/api`);

const inFlight = new Map<string, Promise<unknown>>();
type CacheEntry={expiresAt:number;value:unknown};
const getCache = new Map<string,CacheEntry>();
const GET_TTL_MS = 5000;
const API_TIMING_LOG = String(import.meta.env.VITE_API_TIMING_LOG ?? 'true').toLowerCase() !== 'false';
// Keep retry keys attached to the specific payload object, not its contents.
// Two intentional equal-amount payments must remain two operations; only a retry
// that reuses the same payload object should reuse its idempotency key.
const payloadIdempotencyKeys = new WeakMap<object,string>();

function logApiTiming(message:string, data?:unknown){
  if(!API_TIMING_LOG || typeof console === 'undefined') return;
  if(data === undefined) console.info(message);
  else console.info(message, data);
}

function notifyMutationSuccess(method:string,path:string){
  if(typeof window==='undefined' || method==='GET') return;
  // Background notification acknowledgements are intentionally silent.
  if(/\/notifications\/(?:[^/]+\/read|clear)$/.test(path) || /\/push\/subscribe$/.test(path)) return;
  const lang=document.documentElement.lang.toLowerCase().startsWith('hi');
  let message=lang?'बदलाव सफलतापूर्वक सहेजे गए':'Changes saved successfully';
  if(method==='DELETE') message=lang?'सफलतापूर्वक हटाया गया':'Deleted successfully';
  else if(/(?:status|activate|deactivate)/i.test(path)) message=lang?'स्थिति सफलतापूर्वक अपडेट हुई':'Status updated successfully';
  else if(/(?:profile-image|logo|proof)/i.test(path)) message=lang?'फ़ाइल सफलतापूर्वक अपलोड हुई':'File uploaded successfully';
  else if(method==='POST' && /(?:login|change-password|reset-password)/i.test(path)) return;
  else if(method==='POST' && /(?:reverse)$/.test(path)) message=lang?'लेन-देन सफलतापूर्वक रिवर्स हुआ':'Transaction reversed successfully';
  else if(method==='POST' && /(?:payments|money-in|monthly-kist|contributions|repayments|loan-payments)/i.test(path)) message=lang?'भुगतान सफलतापूर्वक दर्ज हुआ':'Payment recorded successfully';
  else if(method==='POST') message=lang?'सफलतापूर्वक बनाया गया':'Created successfully';
  else if(method==='PATCH' || method==='PUT') message=lang?'सफलतापूर्वक अपडेट किया गया':'Updated successfully';
  window.dispatchEvent(new CustomEvent('bb-toast',{detail:{type:'success',message}}));
}

export function invalidateApiCache(){ getCache.clear(); }

function withIdempotency(body:any){
  if(!body || typeof body!=="object" || Array.isArray(body)) return body;
  if(body.idempotency_key) return body;
  let key=payloadIdempotencyKeys.get(body);
  if(!key){
    key=typeof crypto!=="undefined" && typeof crypto.randomUUID==="function" ? crypto.randomUUID() : `bb-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    payloadIdempotencyKeys.set(body,key);
  }
  return {...body,idempotency_key:key};
}

async function request<T>(path:string,options:RequestInit={}):Promise<T>{
  const token=localStorage.getItem('bb-token');
  const method=(options.method||'GET').toUpperCase();
  const headers=new Headers(options.headers);
  if(options.body && !(options.body instanceof FormData)) headers.set('Content-Type','application/json');
  if(token) headers.set('Authorization',`Bearer ${token}`);

  const url=`${BASE}${path}`;
  const key=method==='GET' ? `${url}|${token||''}` : '';
  if(key){
    const cached=getCache.get(key);
    if(cached && cached.expiresAt>Date.now()) return cached.value as T;
    if(cached) getCache.delete(key);
    if(inFlight.has(key)) return inFlight.get(key) as Promise<T>;
  }

  const run=(async()=>{
    const started=typeof performance !== 'undefined' ? performance.now() : Date.now();
    const requestId=`web-${Math.random().toString(36).slice(2,8)}`;
    logApiTiming(`[api:start] ${requestId} ${method} ${path}`);
    try{
      const res=await fetch(url,{...options,headers});
      const serverMs=res.headers.get('X-Process-Time-Ms');
      const backendRequestId=res.headers.get('X-Request-Id');
      if(!res.ok){
        const b=await res.json().catch(()=>({}));
        if(res.status===401){ localStorage.removeItem('bb-token'); localStorage.removeItem('bb-user'); invalidateApiCache(); }
        const fallback:Record<number,string>={400:'Please check the entered information and try again.',401:'Your session has expired. Please sign in again.',403:'You do not have permission to perform this action.',404:'The requested record could not be found.',409:'This change conflicts with the latest data. Refresh and try again.',413:'The selected file is too large.',422:'Some information is invalid. Please review the form.',429:'Too many requests. Please wait a moment and try again.',500:'Something went wrong on our side. Please try again.',502:'The server is temporarily unavailable. Please try again.',503:'The service is temporarily unavailable. Please try again.',504:'The server took too long to respond. Please try again.'};
        const detail=typeof b.detail==='string'?b.detail:'';
        throw new Error(detail || fallback[res.status] || `Request failed (${res.status}). Please try again.`);
      }
      const value=await res.json() as T;
      if(key) getCache.set(key,{expiresAt:Date.now()+GET_TTL_MS,value});
      else { invalidateApiCache(); notifyMutationSuccess(method,path); }
      const elapsed=(typeof performance !== 'undefined' ? performance.now() : Date.now())-started;
      logApiTiming(`[api:end] ${requestId} ${method} ${path}`,{
        status:res.status,
        totalMs:Math.round(elapsed),
        serverMs:serverMs ? Number(serverMs) : undefined,
        serverRequestId:backendRequestId || undefined,
      });
      return value;
    }catch(error:any){
      const elapsed=(typeof performance !== 'undefined' ? performance.now() : Date.now())-started;
      logApiTiming(`[api:end] ${requestId} ${method} ${path}`,{
        status:'error',
        totalMs:Math.round(elapsed),
        message:error?.message||String(error),
      });
      if(error instanceof TypeError) throw new Error('Network request failed');
      throw error;
    }
  })();

  if(key){
    inFlight.set(key,run);
    run.finally(()=>inFlight.delete(key)).catch(()=>{});
  }
  return run;
}


export const api={
 login:(phone:string,password:string)=>request<{access_token:string;user:User}>('/auth/login',{method:'POST',body:JSON.stringify({phone,password})}),
 me:()=>request<User>('/auth/me'),
 uploadProfileImage:(file:File)=>{const fd=new FormData();fd.append('file',file);return request<any>('/auth/profile-image',{method:'POST',body:fd})},
 deleteProfileImage:()=>request<any>('/auth/profile-image',{method:'DELETE'}),
 changePassword:(body:any)=>request<any>('/auth/change-password',{method:'POST',body:JSON.stringify(body)}),
 tenants:()=>request<Tenant[]>('/super-admin/tenants'),
 userActivity:()=>request<Array<{userId:string;name:string;lastLoginAt:string}>>('/super-admin/user-activity'),
 backupHistory:()=>request<{items:any[]}>('/super-admin/backups'),
 backupStatus:()=>request<any>('/super-admin/backups/status'),
 createBackup:async(backupType:'manual'|'automatic')=>{
   const token=localStorage.getItem('bb-token');
   const response=await fetch(`${BASE}/super-admin/backups?backup_type=${encodeURIComponent(backupType)}`,{method:'POST',headers:{Authorization:`Bearer ${token}`}});
   if(!response.ok){const body=await response.json().catch(()=>({}));throw new Error(typeof body.detail==='string'?body.detail:`Backup failed (${response.status})`)}
   if(backupType==='manual'){
     const blob=await response.blob();
     const disposition=response.headers.get('Content-Disposition')||'';
     const match=disposition.match(/filename="?([^";]+)"?/i);
     return {blob,filename:match?.[1]||'BharatBachat_Full_Backup.zip'};
   }
   return await response.json();
 },
 downloadBackup:async(backupId:string)=>{
   const token=localStorage.getItem('bb-token');
   const response=await fetch(`${BASE}/super-admin/backups/${encodeURIComponent(backupId)}/download`,{headers:{Authorization:`Bearer ${token}`}});
   if(!response.ok){const body=await response.json().catch(()=>({}));throw new Error(typeof body.detail==='string'?body.detail:`Download failed (${response.status})`)}
   const blob=await response.blob();
   const disposition=response.headers.get('Content-Disposition')||'';
   const match=disposition.match(/filename="?([^";]+)"?/i);
   return {blob,filename:match?.[1]||`BharatBachat_${backupId}.zip`};
 },
 pushPublicKey:()=>request<{public_key:string;configured:boolean}>('/push/public-key'),
 savePushSubscription:(subscription:any)=>request<any>('/push/subscribe',{method:'POST',body:JSON.stringify({subscription})}),
 pushSettings:()=>request<any>('/push/settings'),
 pushLogs:()=>request<{items:any[]}>('/push/logs'),
 savePushSettings:(body:any)=>request<any>('/push/settings',{method:'PUT',body:JSON.stringify(body)}),
 createTenant:(body:any)=>request<any>('/super-admin/tenants',{method:'POST',body:JSON.stringify(body)}),
 uploadTenantLogo:(id:string,file:File)=>{const fd=new FormData();fd.append('file',file);return request<any>(`/super-admin/tenants/${id}/logo`,{method:'POST',body:fd})},
 uploadGroupLogo:(id:string,file:File)=>{const fd=new FormData();fd.append('file',file);return request<any>(`/group/${id}/logo`,{method:'POST',body:fd})},
 tenantStatus:(id:string,active:boolean)=>request<any>(`/super-admin/tenants/${id}/status`,{method:'PATCH',body:JSON.stringify({active})}),
 tenantSettings:(id:string,kist_per_share:number)=>request<any>(`/super-admin/tenants/${id}/settings`,{method:'PATCH',body:JSON.stringify({kist_per_share})}),
 admins:()=>request<any[]>('/super-admin/admins'),
 createAdmin:(body:any)=>request<any>('/super-admin/admins',{method:'POST',body:JSON.stringify(body)}),
 adminStatus:(id:string,active:boolean)=>request<any>(`/super-admin/users/${id}/status`,{method:'PATCH',body:JSON.stringify({active})}),
 resetUserPassword:(id:string,password:string)=>request<any>(`/super-admin/users/${id}/reset-password`,{method:'POST',body:JSON.stringify({password})}),
 dashboard:(id:string)=>request<any>(`/group/${id}/dashboard`),
 supportContacts:(id:string)=>request<any[]>(`/group/${id}/support-contacts`),
 accounting:(id:string,view:string,params="")=>request<any>(`/group/${id}/accounting/${view}${params}`),
 adminOverview:(id:string)=>request<any>(`/group/${id}/admin-overview`),
 summary:(id:string,memberId?:string)=>request<any>(`/group/${id}/summary${memberId?`?member_id=${encodeURIComponent(memberId)}`:''}`),
 tenant:(id:string)=>request<Tenant>(`/group/${id}`),
 analytics:(id:string,months?:number,shareNo?:number,memberId?:string,scope?:'group'|'personal')=>{const q=new URLSearchParams();if(months!==undefined)q.set('months',String(months));if(shareNo!==undefined)q.set('share_no',String(shareNo));if(memberId)q.set('member_id',memberId);if(scope)q.set('scope',scope);const qs=q.toString();return request<any[]>(`/group/${id}/analytics${qs?`?${qs}`:''}`)},
 members:(id:string)=>request<Member[]>(`/group/${id}/members`),
 membersPage:(id:string,page=1,pageSize=10,search='',status='all')=>{const q=new URLSearchParams({page:String(page),page_size:String(pageSize)});if(search.trim())q.set('search',search.trim());if(status&&status!=='all')q.set('status',status);return request<any>(`/group/${id}/members?${q.toString()}`)},
 memberShares:(tid:string,mid:string)=>request<import('./types').Share[]>(`/group/${tid}/members/${mid}/shares`),
 memberDetails:(tid:string,mid:string)=>request<any>(`/group/${tid}/members/${mid}/details`),
 memberActivity:(tid:string,mid:string,page=1,pageSize=10)=>request<any>(`/group/${tid}/members/${mid}/activity?page=${page}&page_size=${pageSize}`),
 addMember:(id:string,b:any)=>request<any>(`/group/${id}/members`,{method:'POST',body:JSON.stringify(b)}),
 addMemberWithDocuments:(id:string,b:any,aadhaar?:File|null,pan?:File|null)=>{const fd=new FormData();for(const [k,v] of Object.entries(b)){if(v!==undefined&&v!==null&&String(v)!=='')fd.append(k,String(v));}if(aadhaar)fd.append('aadhaar_file',aadhaar);if(pan)fd.append('pan_file',pan);return request<any>(`/group/${id}/members-with-documents`,{method:'POST',body:fd})},
 uploadMemberDocuments:(tid:string,mid:string,aadhaar?:File|null,pan?:File|null)=>{const fd=new FormData();if(aadhaar)fd.append('aadhaar_file',aadhaar);if(pan)fd.append('pan_file',pan);return request<any>(`/group/${tid}/members/${mid}/documents`,{method:'POST',body:fd})},
 updateMember:(tid:string,mid:string,b:any)=>request<any>(`/group/${tid}/members/${mid}`,{method:'PATCH',body:JSON.stringify(b)}),
 memberStatus:(tid:string,mid:string,active:boolean)=>request<any>(`/group/${tid}/members/${mid}/status`,{method:'PATCH',body:JSON.stringify({active})}),
 resetMemberPassword:(tid:string,mid:string,password:string)=>request<any>(`/group/${tid}/members/${mid}/reset-password`,{method:'POST',body:JSON.stringify({password})}),
 uploadMemberProfileImage:(tid:string,mid:string,file:File)=>{const fd=new FormData();fd.append('file',file);return request<any>(`/group/${tid}/members/${mid}/profile-image`,{method:'POST',body:fd})},
 deleteMemberProfileImage:(tid:string,mid:string)=>request<any>(`/group/${tid}/members/${mid}/profile-image`,{method:'DELETE'}),
 registerOverview:(tid:string)=>request<any>(`/group/${tid}/register-overview`),
 ledgerOverview:(tid:string)=>request<any>(`/group/${tid}/ledger-overview`),
 loansOverview:(tid:string)=>request<any>(`/group/${tid}/loans-overview`),
  groupSettings:(tid:string)=>request<any>(`/group/${tid}/settings`),
  updateGroupSettings:(tid:string,b:any)=>request<any>(`/group/${tid}/settings`,{method:'PATCH',body:JSON.stringify(b)}),
  loanEligibility:(tid:string,memberId:string,amount?:number,months?:number)=>{const q=new URLSearchParams();if(amount!==undefined&&amount>0)q.set('amount',String(amount));if(months!==undefined)q.set('months',String(months));const qs=q.toString();return request<any>(`/group/${tid}/loan-eligibility/${memberId}${qs?`?${qs}`:''}`)},
 personalLoanOverview:(tid:string)=>request<any>(`/group/${tid}/personal-loan-overview`),
 transactions:(tid:string,params='')=>request<Transaction[]>(`/group/${tid}/transactions${params}`),
 reverseTransaction:(tid:string,id:string)=>request<any>(`/group/${tid}/transactions/${id}/reverse`,{method:'POST',body:JSON.stringify({idempotency_key:`reversal:${id}`})}),
 groupActivity:(tid:string,page=1,pageSize=10)=>request<any>(`/group/${tid}/activity?page=${page}&page_size=${pageSize}`),
 contributions:(tid:string,b:any)=>request<any>(`/group/${tid}/contributions`,{method:'POST',body:JSON.stringify(withIdempotency(b))}),
 monthlyKistSummary:(tid:string,period:string)=>request<any>(`/group/${tid}/monthly-kist-summary?period=${encodeURIComponent(period)}`),
 monthlyKistStatus:(tid:string,mid:string,period:string)=>request<any>(`/group/${tid}/monthly-kist/${mid}?period=${encodeURIComponent(period)}`),
 monthlyKist:async(tid:string,b:any)=>{const result=await request<any>(`/group/${tid}/monthly-kist`,{method:'POST',body:JSON.stringify(withIdempotency(b))});if(typeof window!=="undefined"&&b.member_id&&b.period){const token=localStorage.getItem('bb-token');const receipt=await fetch(`${BASE}/reports/monthly-kist/${tid}/${b.member_id}/${encodeURIComponent(b.period)}`,{headers:token?{Authorization:`Bearer ${token}`}:{}});if(receipt.ok){const url=URL.createObjectURL(await receipt.blob());const link=document.createElement('a');link.href=url;link.download=`BC_Kist_${b.period}_${String(b.member_id).slice(-6)}.pdf`;document.body.appendChild(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000)}}return result},
 monthlyKistBulkStatus:(tid:string,period:string,page=1,pageSize=10,search='')=>request<any>(`/group/${tid}/monthly-kist-bulk-status?period=${encodeURIComponent(period)}&page=${page}&page_size=${pageSize}&search=${encodeURIComponent(search)}`),
 monthlyKistBulk:(tid:string,b:any)=>request<any>(`/group/${tid}/monthly-kist-bulk`,{method:'POST',body:JSON.stringify(withIdempotency(b))}),
 moneyIn:(tid:string,b:any)=>request<any>(`/group/${tid}/money-in`,{method:'POST',body:JSON.stringify(withIdempotency(b))}),
 loans:(tid:string,memberId?:string)=>request<Loan[]>(`/group/${tid}/loans${memberId?`?member_id=${encodeURIComponent(memberId)}`:''}`),
 loansPage:(tid:string,page=1,pageSize=10,memberId?:string)=>{const q=new URLSearchParams({page:String(page),page_size:String(pageSize)});if(memberId)q.set('member_id',memberId);return request<any>(`/group/${tid}/loans?${q.toString()}`)},
 groupLoans:(tid:string)=>request<any[]>(`/group/${tid}/group-loans`),
 createLoan:(tid:string,b:any)=>request<any>(`/group/${tid}/loans`,{method:'POST',body:JSON.stringify(withIdempotency(b))}),
 loanPayment:(tid:string,b:any)=>request<any>(`/group/${tid}/loan-payments`,{method:'POST',body:JSON.stringify(withIdempotency(b))}),
 loanRequests:(tid:string)=>request<any[]>(`/group/${tid}/loan-requests`),
 createLoanRequest:(tid:string,b:any)=>request<any>(`/group/${tid}/loan-requests`,{method:'POST',body:JSON.stringify(withIdempotency(b))}),
 uploadLoanRequestDocuments:(tid:string,rid:string,files:{aadhaar?:File|null;passbook?:File|null;income_proof?:File|null})=>{const fd=new FormData();for(const [k,v] of Object.entries(files))if(v)fd.append(k,v);return request<any>(`/group/${tid}/loan-requests/${rid}/documents`,{method:'POST',body:fd})},
 decideLoanRequest:(tid:string,rid:string,b:any)=>request<any>(`/group/${tid}/loan-requests/${rid}`,{method:'PATCH',body:JSON.stringify(b)}),
 expenses:(tid:string)=>request<any[]>(`/group/${tid}/expenses`),
 expensesPage:(tid:string,page=1,pageSize=10)=>request<any>(`/group/${tid}/expenses?page=${page}&page_size=${pageSize}`),
 categories:(tid:string)=>request<any[]>(`/group/${tid}/expense-categories`),
 createCategory:(tid:string,b:any)=>request<any>(`/group/${tid}/expense-categories`,{method:'POST',body:JSON.stringify(b)}),
 createExpense:(tid:string,b:any)=>request<any>(`/group/${tid}/expenses`,{method:'POST',body:JSON.stringify(withIdempotency(b))}),
 audit:(tid:string)=>request<any[]>(`/group/${tid}/audit`),
 auditPage:(tid:string,page=1,pageSize=10)=>request<any>(`/group/${tid}/audit?page=${page}&page_size=${pageSize}`),
 uploadExpenseProof:(tid:string,id:string,file:File)=>{const fd=new FormData();fd.append('file',file);return request<any>(`/group/${tid}/expenses/${id}/proof`,{method:'POST',body:fd})},
 passbook:(tid:string,mid:string,params='')=>request<Transaction[]>(`/group/${tid}/passbook/${mid}${params}`),
 passbookSummary:(tid:string,mid:string,params='')=>request<any>(`/group/${tid}/passbook-summary/${mid}${params}`),
 receiptUrl:(tid:string,id:string)=>`${BASE}/reports/receipt/${tid}/${id}`,
 passbookPdfUrl:(tid:string,id:string,params='')=>`${BASE}/reports/passbook/${tid}/${id}${params}`,
 receiptBundleUrl:(tid:string,id:string,params='')=>`${BASE}/reports/receipt-bundle/${tid}/${id}${params}`,
 monthlyKistReceiptUrl:(tid:string,id:string,period:string)=>`${BASE}/reports/monthly-kist/${tid}/${id}/${encodeURIComponent(period)}`,
 notifications:(tid:string)=>request<any[]>(`/group/${tid}/notifications`),
 markNotificationRead:(tid:string,id:string)=>request<any>(`/group/${tid}/notifications/${id}/read`,{method:'PATCH'}),
  clearNotifications:(tid:string,ids:string[])=>request<any>(`/group/${tid}/notifications/clear`,{method:'POST',body:JSON.stringify({ids})}),
 deleteNotification:(tid:string,id:string)=>request<any>(`/group/${tid}/notifications/${id}`,{method:'DELETE'}),
 fetchBlob:async(url:string)=>{
    const started=typeof performance !== 'undefined' ? performance.now() : Date.now();
    const requestId=`web-${Math.random().toString(36).slice(2,8)}`;
    logApiTiming(`[api:start] ${requestId} GET ${url}`);
    try{
      const token=localStorage.getItem('bb-token');
      const r=await fetch(url,{headers:{Authorization:`Bearer ${token}`}});
      if(!r.ok) throw new Error('Unable to generate PDF');
      const blob=await r.blob();
      const elapsed=(typeof performance !== 'undefined' ? performance.now() : Date.now())-started;
      logApiTiming(`[api:end] ${requestId} GET ${new URL(url,window.location.origin).pathname}`,{
        status:r.status,
        totalMs:Math.round(elapsed),
        serverMs:r.headers.get('X-Process-Time-Ms') ? Number(r.headers.get('X-Process-Time-Ms')) : undefined,
        serverRequestId:r.headers.get('X-Request-Id') || undefined,
      });
      return blob;
    }catch(error:any){
      const elapsed=(typeof performance !== 'undefined' ? performance.now() : Date.now())-started;
      logApiTiming(`[api:end] ${requestId} GET ${url}`,{status:'error',totalMs:Math.round(elapsed),message:error?.message||String(error)});
      throw error;
    }
  },
};
