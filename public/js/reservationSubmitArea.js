// 対象の要素
const submitArea = document.querySelector(".res-info-form__submit-area");
// 監視対象のfooter要素
const footer = document.getElementById("footer");

// Intersection Observerの設定
const observer = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                submitArea.classList.remove("js-show");
            } else {
                submitArea.classList.add("js-show");
            }
        });
    },
    {
        root: null, // ビューポートを基準に監視
        threshold: 0.1, // footerの10%が表示されたら反応
    }
);

// 監視開始
observer.observe(footer);
