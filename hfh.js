const product = [
    {title: 'набор', img: 'IMG_20261212_142525_497.jpg', price: '650$', category: 'Набор'},
    {title: 'нитка', img: 'IMG_20261212_142643_397.jpg', price: '250$', category: 'Браслет на нитке'},
    {title: 'пины', img: 'IMG_20261212_142915_264.jpg', price: '350$', category: 'Браслет на пинах'}
]

const Search = document.getElementById('Search')
const SearchButton = document.getElementById('SearchButton')
const Cat1 = document.getElementById('Cat1')
const Cat2 = document.getElementById('Cat2')
const Cat3 = document.getElementById('Cat3')
const MagazinesProducts = document.getElementById('MagazinesProducts')
const Result = document.getElementById('Result')

function renderProducts() {
    MagazinesProducts.innerHTML = '';
    let productFilt = product.filter((prods) => {
      if (Cat1.checked) {
        if (prods.category === Cat1) {
          return prods.category == Cat1
        } 
      } else if (Cat2.checked) {
        if (prods.category === Cat2) {
          return prods.category == Cat2
        }
      } else if (Cat3.checked) {
        if (prods.category === Cat3) {
          return prods.category == Cat3
        }
      } else {
        return true
      }

      productFilt.foreach((prods) => {
        const item = document.createElement('li')
        const title = document.createElement('span')
        title.textContent = product.title
        const img = document.createElement('img')
        img.scr = product.img
        const price = document.createElement('span')
        price.textContent = product.price 

        item.append(title, img, price)
        MagazinesProducts.append(item)
      })
    })
    }

renderProducts();
