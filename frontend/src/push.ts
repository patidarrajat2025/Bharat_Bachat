import { api } from './api';

function decodeVapidKey(value: string): ArrayBuffer {
  const padding = '='.repeat((4 - value.length % 4) % 4);
  const base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);

  // Allocate an ArrayBuffer explicitly. This keeps the result compatible with
  // DOM BufferSource typings even when Uint8Array is typed as ArrayBufferLike.
  const buffer = new ArrayBuffer(raw.length);
  const bytes = new Uint8Array(buffer);
  for (let index = 0; index < raw.length; index += 1) {
    bytes[index] = raw.charCodeAt(index);
  }
  return buffer;
}

export async function enableBrowserPush(): Promise<boolean> {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return false;
  const config = await api.pushPublicKey();
  if (!config.configured || !config.public_key) return false;
  const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
  if (permission !== 'granted') return false;
  const registration = await navigator.serviceWorker.register('/push-sw.js', { scope: '/push-scope/' });
  let subscription = await registration.pushManager.getSubscription();
  if (!subscription) {
    subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: decodeVapidKey(config.public_key) });
  }
  await api.savePushSubscription(subscription.toJSON());
  localStorage.setItem('bb-push-enabled', 'true');
  return true;
}
