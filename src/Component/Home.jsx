import Header from "./Header"
import mockup from '../assets/image-mockups.png'
import online from '../assets/icon-online.png'
import budget from '../assets/icon-budgeting.png'
import onboard from '../assets/icon-onboarding.png'
import api from '../assets/icon-api.png'
import currency from '../assets/image-currency.jpg'
import restaurant from '../assets/image-restaurant.jpg'
import plane from '../assets/image-plane.jpg'
import con from '../assets/image-confetti.jpg'
import Footer from "./Footer"

export default function Home() {

    return (

        <>
        <Header/>
         <section className=" md:relativemd:h-screen md:ml-70 lg:h-screen xl:h-screen w-full bg-no-repeat md:bg-right md:bg-auto  bg-[url('/bg-intro-mobile.png')] lg:bg-[url('/bg-intro-desktop.png')]"> 
                    <section className="md:hidden lg:hidden">
                        <img src={mockup} alt="Image" className="m-auto item-center w-50 md:w-96" />
                   </section>
          </section>
               <section className="flex justify-space-evenly md:absolute top-60 left-0" >
                   <section className=" mt-10 ml-20 mr-20 lg:mt-10 lg:ml-50">
                        <h1 className=" text-3xl text-center md:text-left md:text-3xl lg:text-8xl text-slate-800 font-semibold lg:font-thin w-70 md:w-full">Next generation digital banking</h1>
                        <p className="text-gray-400 mt-5 lg:w-120 text-sm text-center md:text-left lg:text-xl font-thin w-70">Take your financial life online. 
                            Your Digitalbank account will be a one-stop-shop for spending, saving, 
                            budgeting, investing, and much more.
                        </p>
                        <button className="bg-gradient-to-t from-cyan-400 to-green-500 px-3 py-1 lg:px-6 lg:py-2 font-bold 
                        text-white rounded-3xl ml-20 md:ml-0 item-center  lg:rounded-full hover:cursor-pointer mt-5 ">Request Invite</button>

                   </section>
                    <section className="">
                        <img src={mockup} alt="Image" className="m-auto item-center w-50 md:w-356" />
                   </section>
               </section>
            
                <section className="bg-gray-100 lg:h-150 md:120 h-auto w-screen">
                <section>
                    <h1 className="lg:text-5xl text-4xl  text-slate-800 font-thin lg:ml-50 lg:pt-20 pt-10 pr-5 pl-5 mt-20 text-center md:text-left">Why Choose Digitalbank?</h1>
                        <p className="lg:ml-50 lg:w-140 100 p-5  mt-5 text-center md:text-left text-gray-400">We leverage Open Banking to turn your bank account into your financial hub.
                        control your finances like never before.
                    </p>
                </section>
                <section className="lg:ml-50 lg:flex lg:flex-row flex flex-col gap-10 ">
                    <section className="mt-10">
                        <img src={online} alt="onlinebanking" className="m-auto item-center"/>
                        <h3 className="text-slate-800 font-semibold lg:font-thin-2 text-xl pt-5 pb-5 text-center">Online Banking</h3>
                        <p className="text-gray-400  px-11 text-center md:text-left">Our mordern web and mobile applications allows
                            you to keep tract of your finance wherever you are in the world
                        </p>
                    </section>
                    <section className="mt-10">
                        <img src={budget} alt="Simple Budgeting" className="m-auto item-center"/>
                        <h3 className="text-slate-800 font-semibold lg:font-thin-2 text-xl pt-5 pb-5 text-center">Simple Budgeting</h3>
                        <p className="text-gray-400 px-11 text-center md:text-left">See exactly where your money goes each month. Receive notifications
                            when you're close to hitting your limits
                        </p>
                    </section>
                    <section className="mt-10">
                        <img src={onboard} alt="onboarding" className="m-auto item-center"/>
                        <h3 className="text-slate-800 font-semibold lg:font-thin-2 text-xl pt-5 pb-5 text-center">Fast Onboarding</h3>
                        <p className="text-gray-400 px-11 text-center md:text-left">We don't do branches. Open your account in minutes online and start 
                            taking control of your finances right away.
                        </p>
                    </section>
                    <section className="mt-10">
                        <img src={api} alt="API" className="m-auto item-center"/>
                        <h3 className="text-slate-800 font-semibold lg:font-thin-2 text-xl pt-5 pb-5 text-center">Open API</h3>
                        <p className="text-gray-400 px-11 text-center md:text-left">Manage your savings,invesments, pension, and much more from one account.
                            Tracking your money has never been easier.
                        </p>
                    </section>
                </section>
                
            </section>
             <section className="bg-white h-full w-100 lg:w-full lg:mb-20">
                <section>
                    <h1 className="lg:text-5xl lg:w-full text-4xl text-slate-800 lg:font-thin lg:ml-50 lg:pt-20 pt-10 pr-5 pl-5 lg:mt-20 mt-20 text-center md:text-left">Latest Articles</h1>
                </section>
                <section className="lg:ml-50 lg:flex lg:flex-row flex flex-col gap-20">
                    <section className="mt-10 shadow rounded-xl m-auto item-center">
                        <img src={currency} alt="currency" className="w-70 h-50 rounded-t-xl" />
                        <h5 className="text-gray-400 pl-3 pt-5 pb-3 ">By Claire Robinson</h5>
                        <h3 className="text-slate-800 font-thin-2 text-xl pt-5 pl-3 pb-5 w-60">Receive money in any 
                            currency with no fees </h3>
                        <p className="text-gray-400 w-60 pl-3 pb-3">The world is getting smaller and
                            we're becoming more mobile. So why should you be forced to only
                            receive money in a single...
                        </p>
                    </section>
                    <section className="mt-10 shadow rounded-xl m-auto item-center">
                        <img src={restaurant} alt="res" className="w-70 h-50 rounded-t-xl" />
                        <h5 className="text-gray-400 pl-3 pt-5 pb-3 ">By Wilson Hutton</h5>
                        <h3 className="text-slate-800 font-thin-2 text-xl pt-5 pl-3 pb-5 w-60">Treat yourself without worry
                            about money
                        </h3>
                        <p className="text-gray-400 w-60 pl-3 pb-3">Our simple budgeting features allows you to separate
                            out your spending and set realistic limits each month. That means you...
                        </p>
                    </section>
                    <section className="mt-10 shadow rounded-xl m-auto item-center">
                        <img src={plane} alt="plane" className="w-70 h-50 rounded-t-xl"/>
                        <h5 className="text-gray-400 pl-3 pt-5 pb-3 ">By Wilson Hutton</h5>
                        <h3 className="text-slate-800 font-thin-2 text-xl pt-5 pl-3 pb-5 w-60">Take your Digitalbank card wherever you go</h3>
                        <p className="text-gray-400 w-60 pl-3 pb-3">We want you to enjoy your travels. This is why we don't charge any fees on purchase 
                            while you're abroad. We'll even....
                        </p>
                    </section>
                    <section className="mt-10 shadow rounded-xl m-auto item-center">
                        <img src={con} alt="con" className="w-70 h-50 rounded-t-xl"/>
                        <h5 className="text-gray-400 pl-3 pt-5 pb-3 ">By Claire Robinson</h5>
                        <h3 className="text-slate-800 font-thin-2 text-xl pt-5 pl-3 pb-5 w-60">Our invite-only Beta account are now live!</h3>
                        <p className="text-gray-400 w-60 pl-3 pb-3">After a lot of hard work by the whole team, we're
                            excited to launch our closed beta. It's easy to request an invite through...
                        </p>
                    </section>
                </section>
                
            </section>

        <Footer/>
        </>

    )
    
}