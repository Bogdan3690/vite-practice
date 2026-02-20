function createItems(galleryItems) {
  // let items = []

  //   for (let i = 0; i < 6; i++) {

  //       const element = document.createElement('li')
  //       element.classList.add('gallery__item')

  //       const link = document.createElement('a')
  //       link.classList.add('gallery__link')
  //       link.href = galleryItems[i].original

  //       const img = document.createElement('img')
  //       img.classList.add('gallery__image')
  //       img.src = galleryItems[i].preview
  //       img.dataset.org = galleryItems[i].original
  //       img.alt = galleryItems[i].description

  //       link.appendChild(img)
  //       element.appendChild(link)

  //       items.push(element)
  //   }


  const items = galleryItems.map((item) => {
    const element = document.createElement("li");
    element.classList.add("gallery__item");

    const link = document.createElement("a");
    link.classList.add("gallery__link");
    link.href = item.original;

    const img = document.createElement("img");
    img.classList.add("gallery__image");
    img.src = item.preview;
    img.dataset.source = item.original;
    img.alt = item.description;

    link.appendChild(img);
    element.appendChild(link);

    return element;
  });
  return items
}

export default createItems;