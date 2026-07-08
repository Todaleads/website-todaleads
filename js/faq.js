const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const button = item.querySelector(".faq-item__header");

    button.addEventListener("click", () => {

        if(item.classList.contains("active")){

            item.classList.remove("active");

            return;

        }

        faqItems.forEach(i => {

            i.classList.remove("active");

        });

        item.classList.add("active");

    });

});