// Слушаем все клики на странице (перехват на этапе погружения)
document.addEventListener('click', function(e) {
  // Ищем ближайший тег <a> (ссылку), по которому кликнули
  let target = e.target.closest('a');
  
  if (target) {
    // 1. Проверяем, есть ли у ссылки атрибут download, который заставляет браузер скачивать файл
    if (target.hasAttribute('download')) {
      target.removeAttribute('download');
      target.setAttribute('target', '_blank'); // заставляем открыться в новой вкладке
    }
    
    // 2. На некоторых сайтах ссылка на скачивание может быть Blob-объектом
    // В таких случаях лучше дать браузеру попытаться открыть его в новой вкладке
    let href = target.getAttribute('href');
    if (href && (href.toLowerCase().includes('.jpg') || href.toLowerCase().includes('.jpeg') || href.toLowerCase().includes('.png'))) {
        target.setAttribute('target', '_blank');
    }
  }
}, true);
