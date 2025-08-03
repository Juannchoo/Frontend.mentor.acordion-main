const faqs = document.querySelectorAll(".faq");

faqs.forEach(faq => {
  faq.addEventListener("click", () => {
    console.log('clic')


    //recorrer y preguntar por el atributo open

    faqs.forEach(item => {
      if (item !== faq) {
        item.removeAttribute("open");
      }
    });
  });
});


