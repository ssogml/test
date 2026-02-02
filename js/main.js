if ("scrollRestoration" in history) history.scrollRestoration = "manual";
$(window).on("load", function () {

    $("body").addClass("intro-lock");

    gsap.to("#intro", {
        duration: 2, /* 인트로시간 */
        "--r": "200vmax",
        ease: "power3.inOut",
        delay: 2.5, /* 대기시간 */
        onComplete: function () {
            $("#intro").fadeOut(600, function () { /* fadeOut 속도 */
                $(this).remove();
                $("body").removeClass("intro-lock");

                if (window.ScrollTrigger) {
                    ScrollTrigger.refresh();
                    ScrollTrigger.update();
                }
            });
        }
    });
});

gsap.registerPlugin(ScrollTrigger);

AOS.init({
    duration: 2000,
    once: true,
});

//header
const header = document.querySelector("#header");

let lastScroll = 0;

ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
        const currentScroll = self.scroll();

        if (currentScroll > 20) header.classList.add("is-blur");
        else header.classList.remove("is-blur");

        const isDown = currentScroll > lastScroll;

        if (isDown && currentScroll > 100) {
            gsap.to(header, { y: -header.offsetHeight, duration: 0.4, ease: "power2.out" });
        }
        if (!isDown) {
            gsap.to(header, { y: 0, duration: 0.4, ease: "power2.out" });
        }
        lastScroll = currentScroll;
    }
});


//mgnb
$(".mgnb_wrap").hide();
$(".btn_ham").click(function () {
    $("body").toggleClass("active");
    let txt = $(".btn_ham span").text();
    if (txt === "Menu") {
        $(".btn_ham span").text("Close").addClass("active");
    } else {
        $(".btn_ham span").text("Menu").removeClass("active");
    }
    $(".ham_bg").toggleClass("active");
    $("#header h1").toggleClass("active");
    $(".mgnb_wrap").fadeToggle();
});


$(".mgnb > li").hover(function () {
    $(this).siblings().toggleClass("active");
});

$(".mgnb a").on("click", function () {
    $(".mgnb_wrap").fadeOut();
    $(".ham_bg").removeClass("active");
    $("#header h1").removeClass("active");
    $(".btn_ham span").text("Menu").removeClass("active")
});


/* visual */
/* document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger, SplitText)
    // gsap code here!
    SplitText.create(".split", {
        type: "words, chars",
        onSplit(self) { // runs every time it splits
            gsap.from(self.chars, {
                duration: 1,
                scale: 2,
                autoAlpha: 0,
                stagger: 0.05
            });
        }
    });

    const ani = gsap.timeline();
    ani.to(".visual_txt h1", { yPercent: 300, scale: 0.7 }, "text")

    ScrollTrigger.create({
        animation: ani,
        trigger: ".about",
        start: "100px top",
        end: "900px 300px",
        scrub: true,
        pin: true,
        markers: true
    });

    // gsap 추가는 여기에

}); */



/* gd */
const gd_list = new Swiper(".gd_list", {
    loop: true,
    centeredSlides: true,
    slideToClickedSlide: true,
    watchSlidesProgress: true,
    slidesPerView: 1.5, //0px 이상에서 보이는 슬라이드 갯수
    breakpoints: {
        1200: { slidesPerView: 4, spaceBetween: 40 }, //breakpoints수치 px값 -> 1200px이상에서 보이는 슬라이드 갯수
        1024: { slidesPerView: 3.5, spaceBetween: 20 },
        650: { slidesPerView: 3 },
        450: { slidesPerView: 2 },
    },
    pagination: {
        el: ".gd_list .gd_progress",
        type: "progressbar"
    },
});



document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".sk_info .sk_item");

    items.forEach((item) => {
        const content = item.querySelector(".content");

        item.addEventListener("mouseenter", () => {

            items.forEach((i) => {
                if (i !== item) {
                    i.classList.remove("is-open");
                    const c = i.querySelector(".content");
                    c.style.maxHeight = null;
                }
            });

            item.classList.add("is-open");
            content.style.maxHeight = content.scrollHeight + "px";
        });

        item.addEventListener("mouseleave", () => {
            item.classList.remove("is-open");
            content.style.maxHeight = null;
        });
    });


});