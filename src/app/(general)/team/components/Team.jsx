import React from "react";
import Employee from "./Employee";

function Team() {
	return (
		<section class="px-4 lg:px-16 py-20 text-[#212529] text-center">
			<p class="text-[#1d2a3b] font-light capitalize text-lg">
				the team behind nest nepal
			</p>

			<p class="font-black text-4xl md:text-6xl font-['source_serif_pro'] mt-5 capitalize text-[#242424]">
				we, with passion
			</p>

			<div class="mt-16 flex flex-wrap gap-8 justify-center text-white capitalize">
				<Employee
					Name="Kushal Kafle"
					Position="Chief Executive Officer"
					Picture="/images/team/kushal-kafle.jpeg"
				/>
				<Employee
					Name="bhawesh chaudhary"
					Position="chief technology officer"
					Picture="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ecb605c2-0aa3-46ae-428c-0d556f6df800/public"
				/>
				<Employee
					Name="subas kandel"
					Position="chief operating officer"
					Picture="/images/team/subas-kadel.jpeg"
				/>
				<Employee
					Name="Abiral Lamsal"
					Position="Holistic Technology Lead"
					Picture="/images/team/abi-lamsal.jpeg"
				/>

				<Employee
					Name="tirupati pandey"
					Position="Operations Incharge Officer"
					Picture="/images/team/tirupati.png"
				/>
				<Employee
					Name="yogesh lamichhane"
					Position="technical Support"
					Picture="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/d9de3201-f87d-4e79-25cd-a7d2b233c600/public"
				/>
				<Employee
					Name="Pratish lamichhane"
					Position="Software Development Engineer"
					Picture="/images/team/pratish-lamichhane.jpeg"
				/>
				<Employee
					Linkedin="https://linkedin.com/in/ankurgajurel"
					Name="Ankur Gajurel"
					Position="Software Development Engineer "
					Picture="https://nepalts.com/wp-content/uploads/2023/04/340594708_4967920916666263_6202084740226473625_n-e1681907655712.jpg"
				/>
				<Employee
					Name="Kushal Koirala"
					Position="Software Development Engineer"
					Picture="/images/team/kushal-koirala.jpeg"
				/>
				<Employee
					Name="shree krishna shrestha"
					Position="Software Development Engineer"
					Picture="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/6e75d6dc-e4f3-48ce-8e54-e7cd997bc100/public"
				/>
				<Employee
					Name="Nikesh Singh"
					Position="Chartered Accountant"
					Picture="/images/team/nikesh-singh.jpeg"
				/>
				<Employee
					Name="Abishek Ghorashini"
					Position="Assistant Accountant"
					Picture="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b2209a36-339e-49a1-34e7-be156ef9ec00/public"
				/>

				<Employee
					Name="Manoj Moktan"
					Position="UI/UX Lead"
					Picture="/images/team/manoj-moktan.jpeg"
				/>
				<Employee
					Name="Saugat pyakurel"
					Position="Business Development Officer"
					Picture="/images/team/saugat.jpeg"
				/>
				<Employee
					Name="Rahul Wasti"
					Position="SEO"
					Picture="/images/team/rahul-wasti.jpeg"
				/>
				<Employee
					Name="Himanshu Mahato"
					Position="Jr. Technical Support"
					Picture="/images/team/nest-nepal-replacement.png"
				/>
				<Employee
					Name="Safalta Karki"
					Position="Client Relationship Officer"
					Picture="/images/team/safalta-karki.jpeg"
				/>
				<Employee
					Name="Gautam Kushwaha"
					Position="Chief Marketing Officer"
					Picture="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/66f84c77-1d7d-471f-104a-5c66dd549d00/public"
				/>
				<Employee
					Name="Ripon Mahmud"
					Position="Director of SEO operations"
					Picture="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/132eb4a9-1e87-4130-6ba8-1731c5227200/public"
				/>
			</div>
		</section>
	);
}

export default Team;
