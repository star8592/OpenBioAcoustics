'use strict';
const CACHE_NAME='openbioacoustics-shell-v1';
const SHELL_URLS=[
  '/',
  '/index.html',
  '/annotator.html',
  '/reviewer.html',
  '/registry.html',
  '/timeline.html',
  '/offline.html',
  '/manifest.webmanifest',
  '/icons/openbioacoustics.svg'
];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await cache.addAll(SHELL_URLS);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('openbioacoustics-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(!SHELL_URLS.includes(url.pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    const cached=await cache.match(request,{ignoreSearch:true});
    try{
      const response=await fetch(request);
      if(response.ok&&response.type!=='opaque')await cache.put(request,response.clone());
      return response;
    }catch(error){
      if(cached)return cached;
      if(request.mode==='navigate')return cache.match('/offline.html');
      return Response.error();
    }
  })());
});