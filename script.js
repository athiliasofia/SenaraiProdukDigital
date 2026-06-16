function dapatkanProduk(){

    document.getElementById("mesej").innerHTML =
    "Sedang mendapatkan data...";

    fetch("https://jsonplaceholder.typicode.com/posts")

    .then(function(response){

        console.log(response);

        if(!response.ok){
            throw new Error("Ralat sambungan API");
        }

        return response.json();
    })

    .then(function(data){

        console.log(data);

        document.getElementById("mesej").innerHTML =
        "Data berjaya diperoleh";

        let output = "";

        data.forEach(function(produk){
            output += `
                <div class="produk">
                    <h3>${produk.title}</h3>
                    <p>${produk.body}</p>
                </div>
            `;
        });

        document.getElementById("senaraiProduk").innerHTML =
        output;

    })

    .catch(function(error){

        console.log(error);

        document.getElementById("mesej").innerHTML =
        "Gagal mendapatkan data API.";

    });
}
