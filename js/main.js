(function(){
  var slidesEl = document.getElementById('slides');
  var slideEls = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var total = slideEls.length;
  var sideLinks = Array.prototype.slice.call(document.querySelectorAll('.side-index button'));
  var prevArrow = document.getElementById('prevArrow');
  var nextArrow = document.getElementById('nextArrow');
  var progressBar = document.getElementById('progressBar');
  var scrollHint = document.getElementById('scrollHint');
  var topMark = document.querySelector('.top-mark');
  var slideCount = document.getElementById('slideCount');
  var currentIndex = 1;
  var hashDebounce = null;

  function slideWidth(){ return slidesEl.clientWidth; }

  function goTo(index, opts){
    index = Math.max(1, Math.min(total, index));
    opts = opts || {};
    slidesEl.scrollTo({ left: (index - 1) * slideWidth(), behavior: opts.instant ? 'auto' : 'smooth' });
  }

  function indexFromScroll(){
    return Math.round(slidesEl.scrollLeft / slideWidth()) + 1;
  }

  function updateChrome(index){
    currentIndex = index;
    progressBar.style.width = (index / total * 100) + '%';
    slideCount.textContent = String(index).padStart(2, '0') + ' / ' + total;
    prevArrow.disabled = index <= 1;
    nextArrow.disabled = index >= total;
    scrollHint.style.opacity = index === 1 ? 0.75 : 0;
    topMark.classList.toggle('is-hidden', index === 1 || index === total);

    var activeTarget = null;
    sideLinks.forEach(function(link){
      var t = parseInt(link.dataset.target, 10);
      if(t <= index) activeTarget = link;
    });
    sideLinks.forEach(function(link){ link.classList.toggle('active', link === activeTarget); });
  }

  function onScrollSettled(){
    var idx = indexFromScroll();
    updateChrome(idx);
    history.replaceState(null, '', idx === 1 ? location.pathname : '#' + idx);
  }

  var rafPending = false;
  slidesEl.addEventListener('scroll', function(){
    if(!rafPending){
      rafPending = true;
      requestAnimationFrame(function(){ updateChrome(indexFromScroll()); rafPending = false; });
    }
    clearTimeout(hashDebounce);
    hashDebounce = setTimeout(onScrollSettled, 160);
  }, { passive:true });

  // vertical wheel -> horizontal scroll
  slidesEl.addEventListener('wheel', function(e){
    if(Math.abs(e.deltaY) > Math.abs(e.deltaX)){
      e.preventDefault();
      slidesEl.scrollLeft += e.deltaY;
    }
  }, { passive:false });

  // keyboard navigation
  document.addEventListener('keydown', function(e){
    if(e.repeat) return;
    if(e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' '){
      e.preventDefault(); goTo(currentIndex + 1);
    } else if(e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp'){
      e.preventDefault(); goTo(currentIndex - 1);
    } else if(e.key === 'Home'){
      e.preventDefault(); goTo(1);
    } else if(e.key === 'End'){
      e.preventDefault(); goTo(total);
    }
  });

  prevArrow.addEventListener('click', function(){ goTo(currentIndex - 1); });
  nextArrow.addEventListener('click', function(){ goTo(currentIndex + 1); });
  sideLinks.forEach(function(link){
    link.addEventListener('click', function(){ goTo(parseInt(link.dataset.target, 10)); });
  });

  window.addEventListener('resize', function(){ goTo(currentIndex, { instant:true }); });

  // deep link: index.html#7
  function initFromHash(){
    var hash = location.hash.replace('#', '');
    var n = parseInt(hash, 10);
    if(n >= 1 && n <= total){
      goTo(n, { instant:true });
      updateChrome(n);
    } else {
      updateChrome(1);
    }
  }
  initFromHash();
  window.addEventListener('hashchange', initFromHash);

  // scroll reveal (per slide content)
  var revealEls = document.querySelectorAll('.reveal');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.2 });
  revealEls.forEach(function(el){ io.observe(el); });
})();
