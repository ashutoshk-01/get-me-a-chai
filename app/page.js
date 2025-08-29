
export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center text-white items-center h-[44vh] gap-4">
        <div className="font-bold text-5xl flex gap-2 items-center ">Buy Me a Chai <span><img src="/tea.gif" width={88} alt="" /></span></div>
        <p>Crowdfuding platform got creators. Get funded by your fans and followers.</p>
        <div>
          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Here</button>
          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>
        </div>
      </div>
      <div className="bg-white h-1 opacity-10">
      </div>

      <div className="text-white container mx-auto pb-32 pt-14">
        <h2 className="text-3xl font-bold text-center mb-14">Your fans can buy a Chai</h2>
        <div className="flex gap-5 justify-around ">
          <div className="item flex flex-col items-center justify-center">
            <img className="bg-slate-400 rounded-full p-2 text-black" src="/man.gif" width={88} alt="Man.gif" />
            <p className="font-bold">fans want to help </p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
          <div className="item flex flex-col items-center justify-center">
            <img className="bg-slate-400 rounded-full p-2 text-black" src="/coin.gif" width={88} alt="coin.gif" />
            <p className="font-bold">fans want to help </p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
          <div className="item flex flex-col items-center justify-center">
            <img className="bg-slate-400 rounded-full p-2 text-black" src="/group.gif" width={88} alt="group.gif" />
            <p className="font-bold">fans want to help </p>
            <p className=" text-center">Your fans are available for you to help</p>
          </div>
        </div>
      </div>

      <div className="bg-white h-1 opacity-10"> 
      </div>
      <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-center mb-14">Learn more about us</h2>
        <iframe width="560" height="315" src="https://www.youtube.com/embed/MZAeOFOkCK0?si=rqxqvz3hoYOBiVWm" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
      </div>

    </>
  );
}
