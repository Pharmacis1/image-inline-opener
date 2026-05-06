chrome.downloads.onCreated.addListener((downloadItem) => {
  const url = downloadItem.url || '';
  
  // Проверяем расширение прямо в URL (так как filename на этом этапе еще может быть пуст)
  const isImage = url.match(/\.(jpg|jpeg|png|webp|gif|bmp)(?:\?|#|$)/i);

  if (isImage) {
    // Ищем любую открытую вкладку Service Desk (даже если она не активна прямо сейчас)
    chrome.tabs.query({ url: "*://sd.burgerkingrus.ru/*" }, (tabs) => {
      const isServiceDeskOpen = tabs && tabs.length > 0;
      const referrer = downloadItem.referrer || '';
      
      // Если у пользователя открыта вкладка SD ИЛИ скачивание инициировано оттуда
      if (isServiceDeskOpen || referrer.includes('sd.burgerkingrus.ru')) {
        chrome.downloads.cancel(downloadItem.id);
        
        chrome.tabs.create({
          url: chrome.runtime.getURL(`viewer.html?url=${encodeURIComponent(url)}`)
        });
      }
    });
  }
});
