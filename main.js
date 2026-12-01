// Переменные
const reviewsPrevBtn = document.querySelector(".reviews__item-prev-btn");
const reviewsNextBtn = document.querySelector(".reviews__item-next-btn");
const reviewsMobilePrevBtn = document.querySelector(".reviews__mobile-prev-btn");
const reviewsMobileNextBtn = document.querySelector(".reviews__mobile-next-btn");

const reviewsItemText = document.querySelector(".reviews__item-text");
const reviewsItemName = document.querySelector(".reviews__item-name");
const reviewsItemProfession = document.querySelector(".reviews__item-profession");
const reviewsItemAvatar = document.querySelector(".reviews__item-avatar");

let currentReviewIndex = 0;
const reviewsList = [
    {
        id: 0,
        name: "Jonny Thomas",
        profession: "Project Manager",
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.....",
    },
    {
        id: 1,
        name: "Jenny Jeferson",
        profession: "Designer",
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.....",
    },
    {
        id: 2,
        name: "Michael Corrand",
        profession: "Frontend Developer",
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.....",
    },
];

// Reviews
const changeReviewItem = () => {
    const reviewByIndex = reviewsList.filter(review => review.id === currentReviewIndex)[0];

    if(reviewByIndex !== null) {
        reviewsItemText.innerHTML = reviewByIndex.text;
        reviewsItemName.innerHTML = reviewByIndex.name;
        reviewsItemProfession.innerHTML = reviewByIndex.profession;
        reviewsItemAvatar.setAttribute("src", `./img/Reviews/avatar-${reviewByIndex.id}.jpg`);
    };
};

[reviewsPrevBtn, reviewsMobilePrevBtn].forEach(btn => {
    btn.addEventListener("click", () => {
        let reviewIndex = 0;

        if(currentReviewIndex === 0) {
            reviewIndex = reviewsList.length - 1;
        } else {
            reviewIndex = currentReviewIndex - 1;
        };

        currentReviewIndex = reviewIndex;
        changeReviewItem();
    });
});
[reviewsNextBtn, reviewsMobileNextBtn].forEach(btn => {
    btn.addEventListener("click", () => {
        let reviewIndex = 0;

        if(currentReviewIndex === reviewsList.length - 1) {
            reviewIndex = 0;
        } else {
            reviewIndex = currentReviewIndex + 1;
        };

        currentReviewIndex = reviewIndex;
        changeReviewItem();
    });
});

changeReviewItem();