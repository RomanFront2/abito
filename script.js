const searchBtn = document.querySelector('.search-btn')
const searchInput = document.querySelector('.search-box input')
const cardWrapper = document.querySelector('.content-main__list')

const cardArray = [
    {
        id: 0,
        title: 'Сукно белое',
        price: '170 ₽',
        adress: 'Казань, р-н Вахитовский',
        date: '10 июля 11:39',
        img: 'card-img'
    },

    {
        id: 1,
        title: 'Сукно серое',
        price: '180 ₽',
        adress: 'Воронеж, р-н Вахитовский',
        date: '10 июля 11:39',
        img: 'card-img'
    },

    {
        id: 2,
        title: 'Ведро пластиковое',
        price: '190 ₽',
        adress: 'Пермь, р-н Вахитовский',
        date: '10 июля 11:39',
        img: 'card-img'
    },

    {
        id: 3,
        title: 'Ведро оцинкованое',
        price: '200 ₽',
        adress: 'Мурманск, р-н Вахитовский',
        date: '10 июля 11:39',
        img: 'card-img'
    },

    {
        id: 4,
        title: 'Вафли Артек',
        price: '210 ₽',
        adress: 'Таганрог, р-н Вахитовский',
        date: '10 июля 11:39',
        img: 'card-img'
    },

    {
        id: 5,
        title: 'Мыльные пузыри',
        price: '2000 ₽',
        adress: 'Москва, р-н Бибирево',
        date: '10 июля 11:39',
        img: 'card-img'
    },

]

const render = (cardList) => {
    cardWrapper.innerHTML = ''

    cardList.forEach((item) => {

        cardWrapper.insertAdjacentHTML('beforeend', `<a href="/product.html" class="content-main__list-item">
                                <div class="content-main__list-item--img">
                                    <img src="./image/${item.img}.png" alt="${item.img}">
                                </div>
                                <h5 class="content-main__list-item--title">
                                    ${item.title}
                                </h5>
                                <strong class="content-main__list-item--price">
                                    ${item.price}
                                </strong>
                                <div class="content-main__list-item--desc-box">
                                    <span class="content-main__list-item--desc">
                                        ${item.adress}
                                    </span>
                                    <span class="content-main__list-item--desc">
                                        ${item.date}
                                    </span>
                                </div>
                            </a>`)


    })
}

const filteredArray = (array, value) => {
    return array.filter((item) => {
        return item.title.includes(value) || item.price.includes(value)
    })
}

cardWrapper.style.justifyContent = 'flex-start'
cardWrapper.style.gap = '30px'

render(cardArray)

searchBtn.addEventListener('click', () => {
    render(filteredArray(cardArray, searchInput.value))

})
