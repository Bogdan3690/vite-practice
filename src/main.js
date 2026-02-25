import galleryItems from "./js/gallery-items";
import createItems from "./js/create-items";
import * as basicLightbox from 'basiclightbox';
import "basicLightbox/dist/basicLightbox.min.css";
import Handlebars from "handlebars";
import cardTemplate from "./template/my-template.hbs?raw";


const container = document.querySelector(".js-gallery");
const jsBackdrop = document.querySelector(".js-lightbox");
const overlay = document.querySelector(".lightbox__overlay");
// const modalImg = document.querySelector(".lightbox__image");
const closeBtn = document.querySelector(['button[data-action="close-lightbox"']);

const templateFn = Handlebars.compile(cardTemplate);
const markup = templateFn({items:galleryItems})

console.log(markup);

container.innerHTML = markup

// const items = createItems(galleryItems);

//   container.append(...items);

  //  create instance with lightbox
const instance = basicLightbox.create(`
<img src="" alt="">`, {
  onShow: (instance) => {document.addEventListener("keydown", onEsc);},
	onClose: (instance) => {  document.removeEventListener("keydown", onEsc)}
})

container.addEventListener("click", onClick);
closeBtn.addEventListener("click", onCloseBtnClick);
overlay.addEventListener("click", onBackDropClick);

function onOpenBtnClick() {
  document.jsBackdrop.classList.add('is-open')
}

function onClick(ev) {
    ev.preventDefault()
    console.log(ev.target);
  if (ev.target.nodeName !== "IMG") {// its not a img
    return;
  }
  const modalImg = instance.element().querySelector("img")
  
    modalImg.src = ev.target.dataset.source
    modalImg.alt = ev.target.alt

    instance.show()
//     jsBackdrop.classList.add('is-open')
// document.addEventListener("keydown", onEsc);
}

// function onCloseModal() {
//   document.removeEventListener("keydown", onEsc)
//   jsBackdrop.classList.remove("is-open");
//     modalImg.src = ''
//     modalImg.alt = ''
// }

// function onCloseBtnClick() {
//   onCloseModal();
// }

// function onBackDropClick(ev) {
//   if (ev.target === ev.currentTarget) {
//     onCloseModal();
//   }
//   console.log(ev.target);
//   console.log(ev.currentTarget);
// }

function onEsc(event) {
  console.log(event.code);
  if (event.code === "Escape") {
    // onCloseModal();
    instance.close()
  }
}