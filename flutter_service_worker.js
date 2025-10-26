'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter.js": "888483df48293866f9f41d3d9274a779",
"version.json": "0e2a70d74801fb7614d124eaef5d7ecd",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"tripodLogo.png": "77899cf80d061579da05d157328cc26a",
"main.dart.js": "a7093340c693b43b76cc9b50efd1f40a",
"logo.png": "8147243b35c43e48feebddad6d2899a3",
"assets/AssetManifest.json": "0173a94d086035d90752b80b201b7177",
"assets/AssetManifest.bin.json": "13810bf8c4ac95783395f5b03b191a2d",
"assets/AssetManifest.bin": "a6decc0e60c6fc1a015d8fa724e3a31e",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/FontManifest.json": "21d193b179cd938c3f28d7d8e10365a7",
"assets/assets/MRF/lab5.jpg": "0d3b77b4ff4471534a55a917735a57a5",
"assets/assets/MRF/dsri_lab.jpg": "c41f9cba737cbf3e8ed1739ec233913c",
"assets/assets/MRF/blueWhaleroom.jpg": "98ddbfcc0aa1a3a6a513fa7c2d820a08",
"assets/assets/MRF/fub3.jpg": "9a9927f78a961cfc1d25baf17933127e",
"assets/assets/MRF/cafe2.jpg": "00c4ced7daf1ca54a0b8e2673330d070",
"assets/assets/MRF/door.gif": "6cce2b456b1490748ec984611bb4b390",
"assets/assets/MRF/thinking_space.jpg": "97866712f2d5afa18b682c8b542ef0f1",
"assets/assets/MRF/center_for_bda.jpg": "4d89354cdd60c5945a96b114260aa2a1",
"assets/assets/MRF/lab3.jpg": "903c73100d77104c7477f5c9ccb1bae0",
"assets/assets/MRF/lab7.jpg": "5ed67daf2fa053e0487e83ae8b0928f8",
"assets/assets/MRF/center_for_nmr.jpg": "32c9bc1504d52d09ddbe9e8830678473",
"assets/assets/MRF/ground_lift.jpg": "3785ab2f717f8543add98c9a2dc919f5",
"assets/assets/MRF/lab2.jpg": "2e76781121032214ee72dad55d640efe",
"assets/assets/MRF/firstFoolr_staircase.jpg": "bf4ab85abf6304158994e1c4e735300e",
"assets/assets/MRF/fub_enterence.jpg": "7dc71bb1475126957693b9b628409643",
"assets/assets/MRF/outdoor3.jpg": "6755b0f0cb75a0364b235ab10a3e2e94",
"assets/assets/MRF/tripodLogo.png": "77899cf80d061579da05d157328cc26a",
"assets/assets/MRF/message.png": "a9174f0274294180dce0eda51c044619",
"assets/assets/MRF/unicorn_room.jpg": "a35b55e18304c3bbf5da9d65f559ddcb",
"assets/assets/MRF/fab_1.jpg": "1eeb5545476bf5826edb79e701953360",
"assets/assets/MRF/mcc_tripadlogo.png": "51e0f086e765934eb39ff58b55865f4f",
"assets/assets/MRF/center_for_hr.jpg": "962655eebcd4085836bf8e2b63614d09",
"assets/assets/MRF/logo.png": "8147243b35c43e48feebddad6d2899a3",
"assets/assets/MRF/lab6.jpg": "a8f1e1014564333a5949ddc824cbf205",
"assets/assets/MRF/center_for_ci.jpg": "4c004adec72d78875189133db2e5df77",
"assets/assets/MRF/Cafe1.jpg": "23407c474306f5c4176611f58ba3cb10",
"assets/assets/MRF/center_for_hr_2.jpg": "3e1c5c357af877a6c3e2a767da1761f3",
"assets/assets/MRF/center_for_BF.jpg": "cb2c0b1c09504442608166532b037e7a",
"assets/assets/MRF/dsri.jpg": "fb5360a98611ee6b321913444ad47b68",
"assets/assets/MRF/lab4.jpg": "cc52be1bf1cda2ae671a0dd1607bd41b",
"assets/assets/MRF/enterence.jpg": "9212ceefde71c195765c47ae5b984a46",
"assets/assets/MRF/outdoor2.jpg": "cd9797f4d02b2f063fc110aa3d31947b",
"assets/assets/MRF/ground_floor_side.jpg": "69447780d9184f32829a28da5d9e3fa2",
"assets/assets/MRF/first_floor_side.jpg": "6cc8679a11ad151c5ce77b1fd82a4630",
"assets/assets/MRF/startup_room.jpg": "bdb5a0d77d8ab4d09547626a11b50844",
"assets/assets/MRF/center_for_pr.jpg": "04f6c19c35b6f47ce030d3a568f1a2d2",
"assets/assets/MRF/innovation_parlc.jpg": "461f8e75af5811ab054be758ad064ddc",
"assets/assets/MRF/enterence2.jpg": "53785cbb0b1aee75a6dcf96136a647bf",
"assets/assets/MRF/paper_plane.jpg": "2bcc3275b89d40240cb36c3e6ec6fec3",
"assets/assets/MRF/MMIP_Map.jpg": "9440a1a2baab3b222a4eed23aa4171d3",
"assets/assets/MRF/path_to_gf.jpg": "dcf2db5cd0025ee296cfe2def427250f",
"assets/assets/MRF/zebra1.jpg": "682832cfc47a4a2c6b6cb0e7697ce225",
"assets/assets/MRF/LoadingLogo.png": "96dadc181c232eb67debd8c5690c42cc",
"assets/assets/MRF/ground_staircase.jpg": "5b54ebd5166fd11b362019946adce672",
"assets/assets/MRF/lab8.jpg": "c7b5cd962e2a43ccd6eb914fab0e6c53",
"assets/assets/MRF/camel_room.jpg": "52ade22b576deef6fae832f4eff8678f",
"assets/assets/MRF/mini_con.jpg": "4699af11cbbdd21634d0405cbe1a2cd5",
"assets/assets/MRF/fub2.jpg": "02b3f1aed25351bbb301696cd8c7188f",
"assets/assets/MRF/outdoor1.jpg": "3b31145c4bfa0c5a1db2d36432463c64",
"assets/assets/MRF/first_floor_path.jpg": "763de0c3ec8fc881628f5eac1ac1b71d",
"assets/assets/fonts/MuaraRough.ttf": "994145d39b3def684909876c82d3877d",
"assets/fonts/MaterialIcons-Regular.otf": "3190d9e20065ba600cc7d840d0241692",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/NOTICES": "6cae9b9bb4f0c81642b256737679dfc1",
"index.html": "d815dc33512b5f56c9171c8ba1188e75",
"/": "d815dc33512b5f56c9171c8ba1188e75",
"manifest.json": "7188ba6519852fda701831999587fd99",
"flutter_bootstrap.js": "d8ee1decd97f4a81dc4b1c8896200fbc",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"LoadingLogo.png": "96dadc181c232eb67debd8c5690c42cc"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
