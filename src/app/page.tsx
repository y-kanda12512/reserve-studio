// import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (userId) {
        redirect("/mypage/profile");
    } else {
        redirect("/login");
    }

    // const areaButtons = [
    //     { img: "/top/tokyo.png", alt: "東京都", label: "東京都" },
    //     { img: "/top/tokyo.png", alt: "東京都", label: "東京都" },
    //     { img: "/top/tokyo.png", alt: "東京都", label: "東京都" },
    //     { img: "/top/tokyo.png", alt: "東京都", label: "東京都" },
    //     { img: "/top/tokyo.png", alt: "東京都", label: "東京都" },
    //     { img: "/top/tokyo.png", alt: "東京都", label: "東京都" },
    //     { img: "/top/tokyo.png", alt: "東京都", label: "東京都" },
    //     { img: "/top/tokyo.png", alt: "愛知県", label: "愛知県" },
    //     { img: "/top/tokyo.png", alt: "大阪府", label: "大阪府" },
    //     { img: "/top/tokyo.png", alt: "福岡県", label: "福岡県" },
    // ];

    // const tabLabels = ["北海道・東北", "関東", "中部・北陸", "関西", "中国・四国", "九州・沖縄"];

    // const tabPanels = [
    //     ["北海道", "青森", "岩手", "宮城", "秋田", "山形", "福島"],
    //     ["東京", "神奈川", "埼玉", "千葉", "茨城", "群馬", "栃木"],
    //     ["新潟", "富山", "石川", "福井", "山梨", "長野", "岐阜", "静岡", "愛知"],
    //     ["大阪", "兵庫", "京都", "滋賀", "奈良", "和歌山"],
    //     ["鳥取", "島根", "岡山", "広島", "山口", "徳島", "香川", "愛媛", "高知"],
    //     ["福岡", "佐賀", "長崎", "熊本", "大分", "宮崎", "鹿児島", "沖縄"],
    // ];

    return (
        <>
            <div className="text-center text-6xl py-60">Coming Soon...</div>

            {/*  <section className="fv relative bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/top/fv-img.png')" }}>
                <div className="pt-[90px] px-[14px] pb-[40px] lg:pt-[170px] lg:pb-[115px]">
                    <div className="max-w-[828px] mx-auto">
                        <div className="flex flex-col gap-y-5 text-white text-center">
                            <p className="text-[20px] lg:text-[25px] font-semibold">レンタルスタジオ検索・予約サイト</p>
                            <h1>
                                <Image src="/common/site-logo.png" alt="ReserveStudio" width={171} height={52} className="mx-auto object-contain w-[171px] h-[52px] lg:w-[216px] lg:h-[51px]" />
                            </h1>
                        </div>
                        <div className="fv-search mt-[49px] rounded-[4px] bg-black/85 shadow-sm">
                            <div className="flex gap-y-[14px] flex-col p-[14px] lg:flex-row lg:py-[26px] lg:px-[34px] lg:pb-[27px]">
                                <input type="text" placeholder="エリア・駅名" className="w-full h-[48px] p-[14px] text-[14px] font-light tracking-[1.2px] bg-white border border-lightGray4 placeholder:text-lightGray1 rounded-tr-[4px] rounded-br-[4px] rounded-tl-[4px] rounded-bl-[4px] lg:w-[320px] lg:rounded-tr-[0] lg:rounded-br-[0] lg:rounded-tl-[4px] lg:rounded-bl-[4px]" />
                                <div className="relative lg:w-fit">
                                    <input type="date" placeholder="利用日時" className="w-full h-[48px] p-[14px] text-[14px] font-light tracking-[1.2px] bg-white border border-lightGray4 rounded-tr-[4px] rounded-br-[4px] rounded-tl-[4px] rounded-bl-[4px] lg:rounded-tr-[0] lg:rounded-br-[0] lg:rounded-tl-[0] lg:rounded-bl-[0] lg:w-[320px]" />
                                    <span
                                        className="absolute top-1/2 right-[14px] -translate-y-1/2 z-10"
                                        style={{
                                            borderStyle: "solid",
                                            borderWidth: "7px 5.5px 0 5.5px",
                                            borderColor: "black transparent transparent transparent",
                                        }}
                                    ></span>
                                </div>
                                <button type="button" className="w-full h-[48px] rounded-tr-[4px] rounded-br-[4px] rounded-tl-[4px] rounded-bl-[4px] bg-accent text-white text-[14px] font-semibold tracking-[1.2px] transition-opacity duration-300 hover:opacity-70 lg:w-[120px] lg:rounded-tr-[4px] lg:rounded-br-[4px] lg:rounded-tl-[0] lg:rounded-bl-[0]">
                                    検索する
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="top-content w-full mx-auto px-[14px] py-[40px] max-w-[430px] md:max-w-[680px] lg:max-w-[1240px] lg:py-[40px] lg:pb-[230px]">
                <section className="search-area">
                    <h2 className="top-content__title font-semibold mb-[24px] md:text-[18px] lg:text-[24px]">エリアから探す</h2>

                    <div className="flex justify-center flex-wrap gap-y-[10px] gap-x-[calc(10/374*100%)] lg:gap-[20px] lg:flex-nowrap">
                        {areaButtons.map((item, idx) => (
                            <a key={idx} href="" className={`block relative rounded-[8px] overflow-hidden transition-opacity duration-300 hover:opacity-70 ${idx < 6 ? "lg:hidden" : "hidden lg:block"}`} style={{ width: "31.55%" }}>
                                <div className="relative w-full h-[74px] lg:h-[120px]">
                                    <Image src={item.img} alt={item.alt} fill className="object-cover" />
                                </div>
                                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-light text-[14px] md:text-[18px] lg:text-[20px]">{item.label}</span>
                            </a>
                        ))}
                    </div>

                    <div className="flex justify-between gap-x-[20px]">
                        <div className="hidden lg:flex lg:flex-col justify-between gap-y-[24px] mt-[40px]">
                            <div className="flex gap-x-[40px]">
                                <p className="min-w-[96px] text-[16px] font-semibold text-textBase">北海道・東北</p>
                                <ul className="flex flex-wrap gap-[20px]">
                                    {["北海道", "青森", "秋田", "山形", "岩手", "宮城", "福島"].map((item, idx) => (
                                        <li key={idx}>
                                            <a href="" className="whitespace-nowrap text-[16px] font-light text-accent transition-opacity duration-300 hover:opacity-70">
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex gap-x-[40px]">
                                <p className="min-w-[96px] text-[16px] font-semibold">中部</p>
                                <ul className="flex flex-wrap gap-[20px]">
                                    {["愛知", "岐阜", "静岡", "三重", "新潟", "山梨", "長野", "石川", "富山", "福井"].map((item, idx) => (
                                        <li key={idx}>
                                            <a href="" className="whitespace-nowrap text-[16px] font-light text-accent transition-opacity duration-300 hover:opacity-70">
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex gap-x-[40px]">
                                <p className="min-w-[96px] text-[16px] font-semibold">中国・四国</p>
                                <ul className="flex flex-wrap gap-[20px]">
                                    {["岡山", "広島", "鳥取", "島根", "山口", "香川", "徳島", "愛媛", "高知"].map((item, idx) => (
                                        <li key={idx}>
                                            <a href="" className="whitespace-nowrap text-[16px] font-light text-accent transition-opacity duration-300 hover:opacity-70">
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="hidden lg:flex lg:flex-col justify-between gap-y-[24px] mt-[40px]">
                            <div className="flex gap-x-[40px]">
                                <p className="min-w-[96px] text-[16px] font-semibold">関西</p>
                                <ul className="flex flex-wrap gap-[20px]">
                                    {["東京", "神奈川", "埼玉", "千葉", "栃木", "茨城", "群馬"].map((item, idx) => (
                                        <li key={idx}>
                                            <a href="" className="whitespace-nowrap text-[16px] font-light text-accent transition-opacity duration-300 hover:opacity-70">
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex gap-x-[40px]">
                                <p className="min-w-[96px] text-[16px] font-semibold">中部</p>
                                <ul className="flex flex-wrap gap-[20px]">
                                    {["大阪", "兵庫", "京都", "滋賀", "奈良", "和歌山"].map((item, idx) => (
                                        <li key={idx}>
                                            <a href="" className="whitespace-nowrap text-[16px] font-light text-accent transition-opacity duration-300 hover:opacity-70">
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex gap-x-[40px]">
                                <p className="min-w-[96px] text-[16px] font-semibold">九州・沖縄</p>
                                <ul className="flex flex-wrap gap-[20px]">
                                    {["福岡", "佐賀", "長崎", "熊本", "大分", "宮崎", "鹿児島", "沖縄"].map((item, idx) => (
                                        <li key={idx}>
                                            <a href="" className="whitespace-nowrap text-[16px] font-light text-accent transition-opacity duration-300 hover:opacity-70">
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-[20px] lg:hidden">
                        <div className="flex justify-between gap-x-[4px]">
                            {tabLabels.map((label, idx) => (
                                <button key={idx} className="p-[7.5px] rounded-t-[4px] text-black text-[10px] font-normal md:py-[10px] md:px-[20px] md:text-[14px]" role="tab" id={`tab${idx + 1}`} aria-controls={`panel${idx + 1}`} aria-selected={idx === 0 ? "true" : "false"} tabIndex={idx === 0 ? 0 : -1}>
                                    {label}
                                </button>
                            ))}
                        </div>
                        <div className="search-area-tabs__contents">
                            {tabPanels.map((panelItems, panelIdx) => (
                                <div key={panelIdx} className={`transition-opacity duration-300 ease ${panelIdx === 0 ? "opacity-100 visible h-auto translate-y-0" : "opacity-0 invisible h-0 translate-y-[20px]"}`} role="tabpanel" id={`panel${panelIdx + 1}`} aria-labelledby={`tab${panelIdx + 1}`} tabIndex={0}>
                                    <div className="p-[17px] bg-lightGray6">
                                        <div className="flex flex-wrap gap-x-[10px] gap-y-[14px] text-[14px] transition-opacity duration-300 hover:opacity-70">
                                            {panelItems.map((item, itemIdx) => (
                                                <a key={itemIdx} href="" className="grid place-items-center w-[74px] h-[28px] py-[4px] px-[10px] bg-white rounded-full text-center">
                                                    {item}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <section className="pickup-studio mt-[60px]">
                    <h2 className="font-semibold mb-[24px] md:text-[18px] lg:text-[24px]">ピックアップスタジオ</h2>
                    <div className="overflow-x-auto">
                        <ul className="flex flex-nowrap gap-[12px] w-[1182px]">
                            {[
                                {
                                    img: "/common/studio1.png",
                                    alt: "studio1",
                                    title: "BASS ON TOP 池袋西口店",
                                    tags: ["8部屋", "バンドスタジオ", "24時間", "東京都", "池袋"],
                                },
                                {
                                    img: "/common/studio2.png",
                                    alt: "studio2",
                                    title: "SOUND STUDIO NOAH 初台店",
                                    tags: ["12部屋", "バンドスタジオ", "24時間", "東京都", "初台"],
                                },
                                {
                                    img: "/common/studio3.png",
                                    alt: "studio3",
                                    title: "Sound Studio DOM",
                                    tags: ["3部屋", "バンドスタジオ", "24時間", "東京都", "杉並区"],
                                },
                                {
                                    img: "/common/studio4.png",
                                    alt: "studio4",
                                    title: "BASS ON TOP 池袋西口店",
                                    tags: ["8部屋", "バンドスタジオ", "24時間", "東京都", "池袋"],
                                },
                            ].map((card, idx) => (
                                <li key={idx}>
                                    <a className="transition-opacity duration-300 hover:opacity-70" href="">
                                        <div className="rounded-[6px] overflow-hidden lg:rounded-[12px]">
                                            <Image src={card.img} alt={card.alt} width={300} height={200} className="w-full h-full object-cover" />
                                        </div>
                                        <p className="mt-[12px] text-[14px] font-light text-darkGray2">{card.title}</p>
                                        <div className="flex flex-wrap gap-[8px] mt-[14px]">
                                            {card.tags.map((tag, tIdx) => (
                                                <p key={tIdx} className="px-[8px] py-[2px] text-[12px] font-light text-darkGray2 rounded-[2px] bg-lightGray2">
                                                    {tag}
                                                </p>
                                            ))}
                                        </div>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
                <section className="purpose mt-[60px]">
                    <h2 className="font-semibold mb-[24px] md:text-[18px] lg:text-[24px]">目的から探す</h2>
                    <div className="overflow-x-auto">
                        <ul className="flex gap-x-[12px] w-[1182px]">
                            {[
                                {
                                    img: "/common/purpose1.png",
                                    alt: "studio1",
                                    title: "バンドスタジオ",
                                },
                                {
                                    img: "/common/purpose2.png",
                                    alt: "studio2",
                                    title: "レコーディングスタジオ",
                                },
                                {
                                    img: "/common/purpose3.png",
                                    alt: "studio3",
                                    title: "ピアノスタジオ",
                                },
                                {
                                    img: "/common/purpose4.png",
                                    alt: "studio4",
                                    title: "ダンススタジオ",
                                },
                            ].map((card, idx) => (
                                <li key={idx}>
                                    <a className="transition-opacity duration-300 hover:opacity-70" href="">
                                        <div className="rounded-[12px] overflow-hidden">
                                            <Image src={card.img} alt={card.alt} width={300} height={200} className="w-full object-cover" />
                                        </div>
                                        <p className="mt-[12px] text-[14px] font-light text-darkGray2">{card.title}</p>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </div> */}
        </>
    );
}
