import StatData from "./stat-data";

const Stats = () => {
	return (
		<section className="container mx-auto w-11/12 py-14 md:py-20">
			<div className="mb-8 text-start md:mb-12">
				<p className="max-w-4xl text-base leading-relaxed text-[#525252] dark:text-[#C4C4C4] md:text-xl">
					We believe Africa and its diaspora hold the key to shaping the future
					of Web3. Through hackathons, bounties, and collaborative spaces,
					we&apos;re building a vibrant community where individuals of African
					descent can connect, learn, and lead in the decentralized era.
				</p>
			</div>

			<StatData />
		</section>
	);
};

export default Stats;
