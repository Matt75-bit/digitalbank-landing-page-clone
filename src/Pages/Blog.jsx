import Footer from "../Component/Footer"
import Header from "../Component/Header"
import currency from '../assets/image-currency.jpg'
import restaurant from '../assets/image-restaurant.jpg'
import plane from '../assets/image-plane.jpg'
import con from '../assets/image-confetti.jpg'

export default function Blog(){
    return(

        <>
        <Header/>
             <section className="bg-gradient-to-t from-cyan-400 to-green-500 h-50 m-auto pt-20 lg:h-100 lg:w-full lg:m-auto lg:pt-40 text-center text-white">
                <h1 className="font-bold text-3xl lg:text-8xl">Latest Finance News</h1>
            </section>
            <section className="lg:h-30 h-auto text-center mt-10 mb-10 mx-10 lg:mt-20 lg:mb-30 lg:mx-30">
                <h1 className="font-bold pb-5 text-xl">What is happening in the financial market?</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Praesentium ullam recusandae nemo consectetur ratione perferendis 
                        illo, omnis iure quidem, quis doloremque non eaque numquam nisi 
                        voluptatem autem pariatur. Debitis, facere.
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Praesentium ullam recusandae nemo consectetur ratione perferendis 
                        illo, omnis iure quidem, quis doloremque non eaque numquam nisi 
                        voluptatem autem pariatur. Debitis, facere.
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Praesentium ullam recusandae nemo consectetur ratione perferendis 
                        illo, omnis iure quidem, quis doloremque non eaque numquam nisi 
                        voluptatem autem pariatur. Debitis, facere.
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Praesentium ullam recusandae nemo consectetur ratione perferendis 
                        illo, omnis iure quidem, quis doloremque non eaque numquam nisi 
                        voluptatem autem pariatur. Debitis, facere.
                    </p>
            </section>
            <section className="lg:h-30 h-150 text-center mt-10 mb-10 mx-10 lg:mt-20 lg:mb-30 lg:mx-30">
                <h1 className="font-bold pb-5 text-xl">Get recent update</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Praesentium ullam recusandae nemo consectetur ratione perferendis 
                        illo, omnis iure quidem, quis doloremque non eaque numquam nisi 
                        voluptatem autem pariatur. Debitis, facere.
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Praesentium ullam recusandae nemo consectetur ratione perferendis 
                        illo, omnis iure quidem, quis doloremque non eaque numquam nisi 
                        voluptatem autem pariatur. Debitis, facere.
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Praesentium ullam recusandae nemo consectetur ratione perferendis 
                        illo, omnis iure quidem, quis doloremque non eaque numquam nisi 
                        voluptatem autem pariatur. Debitis, facere.
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Praesentium ullam recusandae nemo consectetur ratione perferendis 
                        illo, omnis iure quidem, quis doloremque non eaque numquam nisi 
                        voluptatem autem pariatur. Debitis, facere.
                    </p>
            </section>
            <section className="bg-white h-full w-100">
                            <section>
                                <h1 className="lg:text-5xl text-4xl text-slate-800 lg:font-thin lg:ml-50 lg:pt-20 pt-10 pr-5 pl-5 lg:mt-70 mt-20 text-center
                                ">Latest Articles</h1>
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