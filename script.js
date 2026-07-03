const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let filter = this.value.toLowerCase();

        let cards = document.querySelectorAll(".blog-card");

        cards.forEach(function(card){

            let title = card.querySelector("h2").textContent.toLowerCase();

            if(title.indexOf(filter) > -1){
                card.style.display = "";
            }else{
                card.style.display = "none";
            }

        });

    });

}