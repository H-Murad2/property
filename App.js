let slider1 = document.getElementById("slider1");
let slider1Mob = document.getElementById("slider1-mob");

const img1 = ["https://themewagon.github.io/property/images/img_1.jpg", "https://themewagon.github.io/property/images/img_2.jpg", "https://themewagon.github.io/property/images/img_3.jpg", "https://themewagon.github.io/property/images/img_4.jpg", "https://themewagon.github.io/property/images/img_5.jpg", "https://themewagon.github.io/property/images/img_6.jpg", "https://themewagon.github.io/property/images/img_7.jpg", "https://themewagon.github.io/property/images/img_8.jpg", "https://themewagon.github.io/property/images/img_5.jpg"];
const price1 = ["1.291.000", "1.291.000", "1.291.000", "1.291.000", "1.291.000", "1.291.000", "1.291.000", "1.291.000", "1.291.000"];
const loc1 = ["5232 California Fake, Ave. 21BC", "5232 California Fake, Ave. 21BC", "5232 California Fake, Ave. 21BC", "5232 California Fake, Ave. 21BC", "5232 California Fake, Ave. 21BC", "5232 California Fake, Ave. 21BC", "5232 California Fake, Ave. 21BC", "5232 California Fake, Ave. 21BC", "5232 California Fake, Ave. 21BC"];
const city1 = ["California, USA", "California, USA", "California, USA", "California, USA", "California, USA", "California, USA", "California, USA", "California, USA", "California, USA"];


if (slider1) slider1.innerHTML = "";
if (slider1Mob) slider1Mob.innerHTML = "";

for (let i = 0; i <= 8; i++) {
 
    let slideHTML = `
     <div class="swiper-slide px-2">
        <div class="border border-gray-400 rounded-lg overflow-hidden mt-4 md:mx-15">
            <div class="w-full h-64 md:h-112.5 overflow-hidden">
                <img
                    src="${img1[i]}"
                    class="w-full h-full object-cover"
                    alt="Property image"
                />
            </div>

            <div class="px-6 md:pl-10">
                <h1 class="text-green-800 underline text-2xl md:text-4xl pt-6 md:pt-10 font-semibold">
                    $${price1[i]}
                </h1>
                <p class="mt-2 text-md md:text-lg text-slate-500 leading-relaxed">
                    ${loc1[i]}
                </p>
                <p class="py-2 font-bold text-xl md:text-2xl">${city1[i]}</p>
                <div class="icons flex gap-3 pb-5">
                    <p class="text-sm md:text-base"><i class="fa-solid fa-bed mr-2"></i>2 beds</p>
                    <p class="text-sm md:text-base"><i class="fa-solid fa-sink mr-2"></i>2 baths</p>
                </div>

                <button
                    type="button"
                    class="w-full md:w-37.5 h-10 border text-white text-lg md:text-xl bg-green-800 rounded-full mb-8"
                >
                    See Details
                </button>
            </div>
        </div>
    </div>
    `;

    if (slider1) slider1.innerHTML += slideHTML;
    if (slider1Mob) slider1Mob.innerHTML += slideHTML;
}

const commonSettings = {
    spaceBetween: 20,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
};

new Swiper('.des-main .properties-swiper', {
    ...commonSettings,
    slidesPerView: 3,
});

new Swiper('.mob-main .properties-swiper', {
    ...commonSettings,
    slidesPerView: 1, 
});


let slider2=document.getElementById("slider2")
const img2=["https://themewagon.github.io/property/images/person_1-min.jpg","https://themewagon.github.io/property/images/person_2-min.jpg","https://themewagon.github.io/property/images/person_4-min.jpg","https://themewagon.github.io/property/images/person_3-min.jpg","https://themewagon.github.io/property/images/person_1-min.jpg","https://themewagon.github.io/property/images/person_2-min.jpg"]
const customer_name=["James Smith","Mike Houston","Cameron Webster","Dave Smith","James Smith","Mike Houston"]

for(let i=0; i<6; i++) {
    slider2.innerHTML += `
    <div class="swiper-slide"> <div class="bg-white p-6 border border-gray-200 rounded-2xl overflow-hidden mt-4 mx-2 w-125">
            <div class="flex flex-col ">
                <div class="min-h-27.5">
                    <img src="${img2[i]}" class="w-28 h-28 rounded-full object-cover" />
                </div>
                <div class="mt-4">
                    <p class="text-amber-400 text-xl">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </p>
                    <p class="text-3xl text-slate-900 font-semibold py-3">${customer_name[i]}</p>
                    <p class="text-lg text-slate-500 mt-1 w-125">
                       “Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”
                    </p>
                    <p class="text-lg text-slate-700 mt-1 italic">Designer, Co-founder</p>
                </div>
            </div>
        </div>
    </div>`;
}
let team = document.getElementById("team");
let teamMob = document.getElementById("team-mob");

let agents = ["James Doe", "Jean Smith", "Alicia Huston"];
let img3 = [
  "https://themewagon.github.io/property/images/person_1-min.jpg",
  "https://themewagon.github.io/property/images/person_2-min.jpg",
  "https://themewagon.github.io/property/images/person_4-min.jpg"
];

if(team) team.innerHTML = "";
if(teamMob) teamMob.innerHTML = "";

for (let i = 0; i < 3; i++) {
  let agentCard = `
    <div class="bg-white relative rounded-lg shadow-md pt-16 pb-10 px-6 mt-16 md:mt-0">
        <div class="w-32 h-32 rounded-full border-4 border-white bg-gray-100 overflow-hidden absolute -top-16 left-1/2 transform -translate-x-1/2 shadow-lg">
            <img src="${img3[i]}" class="w-full h-full object-cover" />
        </div>

        <div class="text-center">
            <h4 class="text-slate-900 text-2xl font-semibold">${agents[i]}</h4>
            <p class="text-slate-500 text-lg mt-1">Real Estate Agent</p>
            
            <div class="text-slate-600 text-lg mt-4 mx-auto leading-relaxed pb-10 w-[80%]">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere officiis inventore cumque tenetur laboriosam.</p>
            </div>

            <div class="flex justify-center items-center gap-4 text-[#00204a]">
                <a href="#"><i class="fa-brands fa-twitter text-2xl md:text-3xl hover:text-green-800"></i></a>
                <a href="#"><i class="fa-brands fa-facebook text-2xl md:text-3xl hover:text-green-800"></i></a>
                <a href="#"><i class="fa-brands fa-instagram text-2xl md:text-3xl hover:text-green-800"></i></a>
                <a href="#"><i class="fa-brands fa-linkedin text-2xl md:text-3xl hover:text-green-800"></i></a>
            </div>
        </div>
    </div>
    `;


  if (team) {
    team.innerHTML += agentCard;
  }


  if (teamMob) {
    teamMob.innerHTML += agentCard;
  }
}

 const openMenu = document.getElementById("openMenu");
  const closeMenu = document.getElementById("closeMenu");
  const mobileMenu = document.getElementById("mobileMenu");

  openMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("flex");
  });

  closeMenu.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    mobileMenu.classList.remove("flex");
  });
