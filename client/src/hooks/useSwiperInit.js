import { useEffect } from 'react';

export const useSwiperInit = () => {
  useEffect(() => {
    // Reinitialize Swipers and other jQuery plugins
    if (window.$) {
      const $ = window.$;

      // Hero Slider
      const sliderActive2 = ".hero-slider";
      if (document.querySelector(sliderActive2)) {
        if (window.Swiper) {
          const sliderInit2 = new window.Swiper(sliderActive2, {
            loop: true,
            slidesPerView: 1,
            effect: "fade",
            speed: 3000,
            autoplay: {
              delay: 7000,
              disableOnInteraction: false,
            },
            navigation: {
              nextEl: ".array-prev",
              prevEl: ".array-next",
            },
          });

          // Animation function
          const animated = function() {
            $(sliderActive2 + " [data-animation]").each(function () {
              let anim = $(this).data("animation");
              let delay = $(this).data("delay");
              let duration = $(this).data("duration");
              $(this)
                .removeClass("anim" + anim)
                .addClass(anim + " animated")
                .css({
                  webkitAnimationDelay: delay,
                  animationDelay: delay,
                  webkitAnimationDuration: duration,
                  animationDuration: duration,
                })
                .one("animationend", function () {
                  $(this).removeClass(anim + " animated");
                });
            });
          };

          animated();
          sliderInit2.on("slideChange", function () {
            $(sliderActive2 + " [data-animation]").removeClass("animated");
          });
          sliderInit2.on("slideChange", animated);
        }
      }

      // Brand Slider
      if (document.querySelector(".brand-slider")) {
        if (window.Swiper) {
          new window.Swiper(".brand-slider", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            centeredSlides: true,
            autoplay: {
              delay: 2000,
              disableOnInteraction: false,
            },
            breakpoints: {
              1199: {
                slidesPerView: 5,
              },
              991: {
                slidesPerView: 4,
              },
              767: {
                slidesPerView: 3,
              },
              575: {
                slidesPerView: 2,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Brand Slider 2
      if (document.querySelector(".brand-slider-2")) {
        if (window.Swiper) {
          new window.Swiper(".brand-slider-2", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            centeredSlides: true,
            autoplay: {
              delay: 2000,
              disableOnInteraction: false,
            },
            breakpoints: {
              1199: {
                slidesPerView: 5,
              },
              991: {
                slidesPerView: 4,
              },
              767: {
                slidesPerView: 3,
              },
              575: {
                slidesPerView: 2,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Service Slider
      if (document.querySelector(".service-slider")) {
        if (window.Swiper) {
          new window.Swiper(".service-slider", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            navigation: {
              nextEl: ".array-prev",
              prevEl: ".array-next",
            },
            breakpoints: {
              1199: {
                slidesPerView: 4,
              },
              991: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 2,
              },
              575: {
                slidesPerView: 2,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Service Slider 2
      if (document.querySelector(".service-slider-2")) {
        if (window.Swiper) {
          new window.Swiper(".service-slider-2", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            pagination: {
              el: ".dot-2",
              clickable: true,
            },
            breakpoints: {
              1199: {
                slidesPerView: 4,
              },
              991: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 2,
              },
              575: {
                slidesPerView: 2,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Project Slider
      if (document.querySelector(".project-slider")) {
        if (window.Swiper) {
          new window.Swiper(".project-slider", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            pagination: {
              el: ".dot-3",
              clickable: true,
            },
            breakpoints: {
              1199: {
                slidesPerView: 4,
              },
              991: {
                slidesPerView: 3,
              },
              767: {
                slidesPerView: 2,
              },
              650: {
                slidesPerView: 2,
              },
              575: {
                slidesPerView: 1,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Project Slider 2
      if (document.querySelector(".project-slider-2")) {
        if (window.Swiper) {
          new window.Swiper(".project-slider-2", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            pagination: {
              el: ".dot-2",
              clickable: true,
            },
            navigation: {
              nextEl: ".array-prev",
              prevEl: ".array-next",
            },
            breakpoints: {
              1199: {
                slidesPerView: 3,
              },
              991: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 2,
              },
              575: {
                slidesPerView: 1,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Project Slider 3
      if (document.querySelector(".project-slider-3")) {
        if (window.Swiper) {
          new window.Swiper(".project-slider-3", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            pagination: {
              el: ".dot-2",
              clickable: true,
            },
            breakpoints: {
              1199: {
                slidesPerView: 4,
              },
              991: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 2,
              },
              650: {
                slidesPerView: 2,
              },
              575: {
                slidesPerView: 1,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Testimonial Slider
      if (document.querySelector(".testimonial-slider")) {
        if (window.Swiper) {
          new window.Swiper(".testimonial-slider", {
            speed: 1500,
            loop: true,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            pagination: {
              el: ".dot-2",
              clickable: true,
            },
          });
        }
      }

      // Testimonial Slider 2
      if (document.querySelector(".testimonial-slider-2")) {
        if (window.Swiper) {
          new window.Swiper(".testimonial-slider-2", {
            speed: 1500,
            loop: true,
            spaceBetween: 30,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            navigation: {
              nextEl: ".array-prev",
              prevEl: ".array-next",
            },
            breakpoints: {
              991: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 1,
              },
              575: {
                slidesPerView: 1,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Testimonial Slider 3
      if (document.querySelector(".testimonial-slider-3")) {
        if (window.Swiper) {
          new window.Swiper(".testimonial-slider-3", {
            speed: 1500,
            loop: true,
            spaceBetween: 30,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            navigation: {
              nextEl: ".array-prev",
              prevEl: ".array-next",
            },
            breakpoints: {
              1199: {
                slidesPerView: 3,
              },
              991: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 1,
              },
              575: {
                slidesPerView: 1,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // News Slider
      if (document.querySelector(".news-slider")) {
        if (window.Swiper) {
          new window.Swiper(".news-slider", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
              delay: 2000,
              disableOnInteraction: false,
            },
            navigation: {
              nextEl: ".array-prev",
              prevEl: ".array-next",
            },
            breakpoints: {
              1199: {
                slidesPerView: 3,
              },
              991: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 2,
              },
              575: {
                slidesPerView: 1,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Team Slider
      if (document.querySelector(".team-slider")) {
        if (window.Swiper) {
          new window.Swiper(".team-slider", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
              delay: 1500,
              disableOnInteraction: false,
            },
            pagination: {
              el: ".dot-2",
              clickable: true,
            },
            breakpoints: {
              1199: {
                slidesPerView: 4,
              },
              991: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 2,
              },
              575: {
                slidesPerView: 2,
              },
              0: {
                slidesPerView: 1,
              },
            },
          });
        }
      }

      // Reinitialize WOW animations
      if (window.WOW) {
        new window.WOW().init();
      }
    }
  }, []);
};
