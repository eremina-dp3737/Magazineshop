const product = [
    {title: 'набор', img: IMG_20261212_142525_497.jpg, price: '650$'},
    {title: 'нитка', img: IMG_20261212_142643_397.jpg, price: '250$'},
    {title: 'пины', img: IMG_20261212_142915_264.jpg, price: '350$'}
]




const Search = document.getElementById('Search')
const SearchButton = document.getElementById('SearchButton')
const Cat1 = document.getElementById('Cat1')
const Cat2 = document.getElementById('Cat2')
const Cat3 = document.getElementById('Cat3')
const MagazinesProducts = document.getElementById('MagazinesProducts')
const Result = document.getElementById('Result')

function renderProducts(){
    MagazinesProducts.innerHTML = '';

    let productFind = product.find((prod) => {
        if (prod === undefined) {
            Result.innerHTML = 'Товар не найден'
          } else {
            Result.innerHTML = productFind
          }
    });
    


}
