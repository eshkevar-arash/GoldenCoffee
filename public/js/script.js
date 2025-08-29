let productsLink = document.querySelector('.desktop-header_subList').querySelectorAll('a')
productsLink = Array.from(productsLink)
const btnMobileMenu = document.querySelector('#btn-mobile-menu')
const mobileMenu = document.querySelector('.mobile-menu')
const siteCover = document.querySelector('#site-cover')
const mobileBasket = document.querySelector('.mobile-basket')
const mobileBasketBtn = document.querySelector('#mobile-basket-btn')
const mobileMenuCloseBtn = document.querySelector('#mobile-menu-close-btn')
const mobileBasketCloseBtn = document.querySelector('#mobile-basket-close-btn')
// ===============================THEME=========================================
let themeBtns = document.querySelectorAll('.theme-btn')
themeBtns = Array.from(themeBtns)
function setIconMoonInThemeBtn(){
    themeBtns.forEach(btn => {
        btn.innerHTML = `
            <svg class="moon size-6 text-orange-300 group-hover:text-orange-400 transition-colors" >
                <use xlink:href="#moon"></use>
            </svg>
        `
        let label = btn.parentElement.querySelector('.label')
        if(label){
            label.textContent = 'تم تیره'
        }
    })
}
function setIconSunInThemeBtn(){
    themeBtns.forEach(btn => {
        btn.innerHTML = `
            <svg class="sun size-6 text-orange-300 group-hover:text-orange-400 transition-colors">
                <use xlink:href="#sun"></use>
            </svg>
        `
        let label = btn.parentElement.querySelector('.label')
        if(label){
            label.textContent = 'تم روشن'
        }
    })
}
themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('dark')
        if(btn.classList.contains('dark')){
            themeBtns.forEach(b => {
                if(b != btn){
                    b.classList.add('dark')
                }
            })
            document.documentElement.setAttribute('data-theme','dark')
            setIconSunInThemeBtn()
            localStorage.setItem('localTheme','dark')
        }else{
            themeBtns.forEach(b => {
                if(b != btn){
                    b.classList.remove('dark')
                }
            })
            document.documentElement.setAttribute('data-theme','light')
            setIconMoonInThemeBtn()
            localStorage.setItem('localTheme','light')
        }
    })
})
// ===============================DESKTOP SHOPPING CART=========================================
const dShoppingBtn = document.querySelector('.dShopping-btn')
const DBasketBox = document.querySelector('.DBasket-box')

dShoppingBtn.addEventListener('click', event => {
    let btn = event.target.closest('.dShopping-btn')
    if(btn){
        DBasketBox.classList.toggle('active')
    }
})
// ===============================USER ACCOUNT=========================================
const userAccount = document.querySelector('.user-account')
const userAccountList = document.querySelector('.user-account__list')
userAccount.addEventListener('click', ()=> {
    userAccountList.parentElement.classList.toggle('active')
})
document.addEventListener('click', event => {
    if(!event.target.closest('.dShopping-btn') && !event.target.closest('.DBasket-box') && !event.target.closest('.swal2-container')){
        if(DBasketBox.classList.contains('active')){
            DBasketBox.classList.remove('active')
        }
    }
    if(!event.target.closest('.user-account') && !event.target.closest('.user-account__list')){
        if(userAccountList.parentElement.classList.contains('active')){
            userAccountList.parentElement.classList.remove('active')
        }
    }
})

// ===============================عملیات ثبت سفارش=========================================
const Toast = Swal.mixin({
    showClass: {
        popup: `
                      animate__animated
                      animate__fadeInDown
                      animate__faster
                    `
    },
    hideClass: {
        popup: `
                      animate__animated
                      animate__fadeOutRight
                      animate__faster
                    `
    },
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
    }
});
let submitBtns = document.querySelectorAll('.submit')
submitBtns = Array.from(submitBtns)
submitBtns.forEach(btn => {
    btn.addEventListener('click', ()=> {
        Swal.fire({
            title: 'آیا مطمئن به ثبت سفارش هستید؟',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'بلی',
            cancelButtonText: 'خیر',
            reverseButtons: true, // جا‌به‌جایی جای دکمه‌ها
            customClass: {
                title: '!text-base !font-dana-medium',       // اندازه فونت کوچیک
                confirmButton: '!bg-teal-600 dark:!bg-emerald-500 hover:!bg-emerald-600  !font-dana-medium',
                cancelButton: 'bg-gray-300 hover:bg-gray-400 !font-dana-medium'
            }
        }).then((result) => {
            if (result.isConfirmed) {
            console.log('کاربر ثبت سفارش را تایید کرد');
            btn.disabled = true
            btn.querySelector('.spinner').classList.remove('hidden')
            btn.querySelector('.submit-label').textContent = 'در حال ثبت'
            setTimeout(() => {
               btn.disabled = false 
               btn.querySelector('.spinner').classList.add('hidden')
               btn.querySelector('.submit-label').textContent = 'ثبت سفارش'
               siteCover.classList.remove('fade')
                mobileBasket.classList.remove('show')
               Toast.fire({
                title:"سفارش شما با موفقیت ثبت شد",
                text : "",
                icon: "success",
                customClass: {
                    title: '!text-base !font-dana-medium',
                    timerProgressBar: '!bg-orange-300' // رنگ نوار پیشرفت
                }
                
            }).then(()=> {
                console.log('saved shod')
                DBasketBox.classList.remove('active')
            });
            }, 3000);
            
            }
        });
    })
})

// =============================== MOBILE MENU && MOBILE BASKET =========================================
 

btnMobileMenu.addEventListener('click', event => {
    let btn=event.target.closest('#btn-mobile-menu')
    if(btn){
        mobileMenu.classList.add('show')
        siteCover.classList.add('fade')
    }
})
mobileBasketBtn.addEventListener('click', event => {
    let btn=event.target.closest('#mobile-basket-btn')
    if(btn){
        mobileBasket.classList.add('show')
        siteCover.classList.add('fade')
    }
})
mobileMenuCloseBtn.addEventListener('click', ()=> {
    siteCover.classList.remove('fade')
    mobileMenu.classList.remove('show')
})
mobileBasketCloseBtn.addEventListener('click', ()=> {
    siteCover.classList.remove('fade')
    mobileBasket.classList.remove('show')
})
siteCover.addEventListener('click', ()=> {
    mobileMenu.classList.remove('show')
    mobileBasket.classList.remove('show')
    siteCover.classList.remove('fade')
})
let mobileMenuToggleBtns = document.querySelectorAll('.mobile-menu-toggle-btn')
mobileMenuToggleBtns = Array.from(mobileMenuToggleBtns)
mobileMenuToggleBtns.forEach(btn => {
    btn.addEventListener('click', event => {
        targetBtn = event.target.closest('.mobile-menu-toggle-btn')
        if(targetBtn){
            mobileMenuToggleBtns.forEach(btn => {
                if(btn != targetBtn){
                    btn.parentElement.classList.remove('active')
                    btn.parentElement.lastElementChild.style.maxHeight = "0px"
                }
            })
            let targetBtnParent= targetBtn.parentElement
            let targetSubList = targetBtn.parentElement.lastElementChild
            targetBtnParent.classList.toggle('active')
            if (targetSubList.style.maxHeight && targetSubList.style.maxHeight !== "0px") {
                targetSubList.style.maxHeight = "0px"; // بستن آکوردیون
            } else {
                targetSubList.style.maxHeight = targetSubList.scrollHeight + "px"; // باز کردن آکوردیون
            }
        }
    })
})



const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    slidesPerView: 'auto',      // مهم: تا عرض سفارشی هر اسلاید اعمال بشه
    spaceBetween: 16,           // فاصله بین اسلایدها
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true   // 🟢 اضافه شده: توقف هنگام هاور
    },
    navigation: {
      nextEl: '#nextBtn',
      prevEl: '#prevBtn'
    },
    breakpoints: {
      1024: {                   // از lg به بعد (تقریبی)
        
        
        spaceBetween: 20
      }
    }
});

// ===============================  Smooth scroll to top (#btn-go-up) and bottom (#btn-go-bottom) when respective buttons are clicked =========================================

function smoothScrollTo(targetY, duration = 1500) {
    const start = window.scrollY;
    const end = targetY;
    const startTime = performance.now();

    function scrollStep(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress < 0.5
        ? 2 * progress * progress        // ease-in
        : -1 + (4 - 2 * progress) * progress; // ease-out

      window.scrollTo(0, start + (end - start) * ease);

      if (progress < 1) {
        requestAnimationFrame(scrollStep);
      }
    }

    requestAnimationFrame(scrollStep);
  }

  // دکمه پایین
  document.getElementById("btn-go-bottom").addEventListener("click", () => {
    smoothScrollTo(document.body.scrollHeight); // انتهای سایت
  });

  // دکمه بالا
  document.getElementById("btn-go-up").addEventListener("click", () => {
    smoothScrollTo(0); // بالای سایت
  });

 // =============================== WINDOW ONLOAD =========================================

window.onload = function(){
    
    
    productsLink.forEach(link => {
        if(link.parentElement.classList.contains('active')){
            link.firstElementChild.style.display = 'block'
        }else{
            link.firstElementChild.style.display = 'none'
        }
    })
    let savedThem = localStorage.getItem('localTheme')
    if(savedThem){
        if(savedThem === 'dark'){
            themeBtns.forEach(btn => {
                btn.classList.add('dark')
            })
            setIconSunInThemeBtn()
            document.documentElement.setAttribute('data-theme','dark')
        }else{
            setIconMoonInThemeBtn()
            document.documentElement.setAttribute('data-theme','light')
        }

    }else{
        setIconMoonInThemeBtn()
        document.documentElement.setAttribute('data-theme','light')
    }
}
