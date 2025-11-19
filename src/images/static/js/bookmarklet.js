const siteUrl = '//127.0.0.1:8000/';
const styleUrl = siteUrl + 'static/css/bookmarklet.css';
const minWidth = 250;
const minHeight = 250;

// load CSS
var head = document.getElementsByTagName('head')[0];  // Get HTML head element
var link = document.createElement('link'); // Create new link Element
link.rel = 'stylesheet'; // set the attributes for link element
link.type = 'text/css';
link.href = styleUrl + '?r=' + Math.floor(Math.random()*9999999999999999);
head.appendChild(link);  // Append link element to HTML head

// load HTML
var body = document.getElementsByTagName('body')[0];
boxHtml = `
  <div id="bookmarklet">
    <a href="#" id="close">&times;</a>
    <h1>Select an image to bookmark:</h1>
    <div class="images"></div>
  </div>`;
body.innerHTML += boxHtml;

function bookmarkletLaunch() {
  bookmarklet = document.getElementById('bookmarklet');
  var imagesFound = bookmarklet.querySelector('.images');

  // clear images found
  imagesFound.innerHTML = '';
  // display bookmarklet
  bookmarklet.style.display = 'block';

  // close event
  bookmarklet.querySelector('#close')
             .addEventListener('click', function(){
    bookmarklet.style.display = 'none'
  });

  // find images in the DOM with the minimum dimensions
  images = document.querySelectorAll('img[src$=".jpg"], img[src$=".jpeg"], img[src$=".png"]');
  images.forEach(image => {
    if(image.naturalWidth >= minWidth
       && image.naturalHeight >= minHeight)
    {
      var imageFound = document.createElement('img');
      imageFound.src = image.src;
      imagesFound.append(imageFound);
    }
  })

  // select image event
  imagesFound.querySelectorAll('img').forEach(image => {
    image.addEventListener('click', function(event){
      imageSelected = event.target;
      bookmarklet.style.display = 'none';
      window.open(siteUrl + 'images/create/?url='
                  + encodeURIComponent(imageSelected.src)
                  + '&title='
                  + encodeURIComponent(document.title),
                  '_blank');
    })
  })
}

// launch the bookmkarklet
bookmarkletLaunch();

/**
javascript:(function(){const e=200,t=200,n="https://127.0.0.1:8000/";if(!window.bookmarklet){const e=document.createElement("script");e.src="//127.0.0.1:8000/static/js/bookmarklet.js?r="+Math.random(),document.body.appendChild(e),window.bookmarklet=!0;return}const o=document.createElement("div");o.innerHTML='<div id="bookmarklet" style="position:fixed;top:20px;right:20px;z-index:999999;background:#fff;padding:20px;border:1px solid #000;box-shadow:0 4px 8px rgba(0,0,0,.2);"><a href="#" id="close" style="float:right;font-size:24px">&times;</a><h1>Select an image to bookmark:</h1><div class="images" style="display:flex;gap:10px;flex-wrap:wrap;"></div></div>',document.body.appendChild(o.firstElementChild);const i=document.getElementById("bookmarklet"),r=i.querySelector(".images");(function(){r.innerHTML="",i.style.display="block",i.querySelector("#close").addEventListener("click",function(e){e.preventDefault(),i.remove()});document.querySelectorAll("img[src$='.jpg'],img[src$='.jpeg'],img[src$='.png']").forEach(o=>{o.naturalWidth>=e&&o.naturalHeight>=t&&(()=>{const e=document.createElement("img");e.src=o.src,e.style.width="120px",e.style.cursor="pointer",e.addEventListener("click",function(){i.remove(),window.open(n+"images/create/?url="+encodeURIComponent(o.src)+"&title="+encodeURIComponent(document.title),"_blank")}),r.appendChild(e)})()})})();})();
*/