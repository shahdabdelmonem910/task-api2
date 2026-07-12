fetch("https://dummyjson.com/products")
    .then(function (result) {
        return result.json();
    })
    .then(function (ali) {

        var ahmed = ali.products;
        var basket = "";

        for (var i = 0; i < ahmed.length; i++) {

                var cartoona = `
                <div class="col-md-4 text-center mb-5">
                    <img src="${ahmed[i].images[0]}" class="w-100" style="height:350px">
                    <h4>Name: ${ahmed[i].title}</h4>
                    <h6>Category: ${ahmed[i].category}</h6>
                    <h6>Brand: ${ahmed[i].brand}</h6>
                    <h6>Stock: ${ahmed[i].stock}</h6>
                    <h6>Rating: ${ahmed[i].rating}</h6>
                    <h6>Price: ${ahmed[i].price}</h6>
                    <h6>ID: ${ahmed[i].id}</h6>
                </div>
                `;

                basket += cartoona;
            }

        document.querySelector(".test").innerHTML = basket;
    })