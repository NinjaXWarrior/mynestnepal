import LeftRight from "../reusables/universal/LeftRight";

function Wordpress() {
  return (
    <>
      <LeftRight
        title="Don't Get Mad, Get WordPress."
        des="Nothing works better than a light speed fast WordPress with all the premium WordPress tools and top notch security."
        image="/images/home/8.png"
        alt="nest nepal provide premium tools and top notch security to provide the faster and safer wordpress experience"
        buttonName="Get Started"
        link="/wordpress-hosting-in-nepal"
      />

      <div class="grid sm:grid-cols-3 px-4 lg:px-8 mb-10 gap-8 lg:gap-16 container w-auto mx-auto">
        <div class="w-[95%]">
          <p class="font-bold text-lg md:text-2xl capitalize mb-4">
            liteSpeed cache
          </p>
          <p class="leading-relaxed">
            The built-in, high-performance dynamic content acceleration feature
            perfectly made for WordPress.
          </p>
        </div>
        <div class="w-[95%]">
          <p class="font-bold text-lg md:text-2xl capitalize mb-4">
            1-Click installer
          </p>
          <p class="leading-relaxed">
            Install WordPress in One Click, Customize it in Second Click and
            Whoa, Your site is ready in no time.
          </p>
        </div>
        <div class="w-[95%]">
          <p class="font-bold text-lg md:text-2xl capitalize mb-4">security</p>
          <p class="leading-relaxed">
            Secured by Imunify360, Your WordPress is protected from Bruteforce
            Attacks and Automated Bot Logins.
          </p>
        </div>
      </div>
      {/* 
			<section class="px-4 lg:px-16 py-20">
				<div class="container mx-auto md:4/4">
					<div class="grid lg:grid-cols-2 gap-20 lg:gap-28 items-center">
						<div>
							<p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
								Don't Get Mad, Get WordPress.
							</p>

							<p class="leading-relaxed mb-8 md:text-xl">
								Nothing works better than a light speed fast WordPress with all
								the premium WordPress tools and top notch security.
							</p>
							<Link href="/wordpress-hosting-in-nepal">
								<button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
									Get Started
								</button>
							</Link>
						</div>
						<div>
							<img
								src="/images/home/8.png"
								alt="wordpress"
								loading="lazy"
								class="mx-auto"
							/>
						</div>
					</div>
				</div>
			</section> */}
    </>
  );
}

export default Wordpress;
