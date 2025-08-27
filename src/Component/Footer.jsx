import dit from '../assets/logo-light.png'
import facebook from '../assets/icon-facebook.png'
import youtube from '../assets/icon-youtube.png'
import twitter from '../assets/icon-twitter.png'
import pinterest from '../assets/icon-pinterest.png'
import insta from '../assets/icon-instagram.png'

export default function Footer (){

    return(

        <>
        <section className="w-screen lg:pl-30 lg:h-150 bg-slate-900 text-center lg:text-left lg:flex lg:gap-50">
            <section>
                <img src={dit} alt="white logo" className='lg:mt-20 lg:pb-10 pb-10 mt-30 pt-20 m-auto item-center lg:m-20' />

                <section className='flex gap-5 justify-center item-cemter lg:flex lg:item-left lg:justify-left'>
                    <img src={facebook} alt="facebook" />
                    <img src={youtube} alt="youtube" />
                    <img src={twitter} alt="twiter" />
                    <img src={pinterest} alt="pinterest" />
                    <img src={insta} alt="instagram" />
                </section>
            </section>
            <section>
                <p className='lg:mt-40 mt-20 pb-10 text-white font-bold'>About Us</p>
                <p className='pb-10 text-white font-bold'>Contact</p>
                <p className='lg:pb-5 pb-5 text-white font-bold'>Blog</p>
            </section>
            <section>
                <p className='lg:mt-40 mt-20 pb-10 text-white font-bold'>Career</p>
                <p className='pb-10 text-white font-bold'>Support</p>
                <p className='pb-10 text-white font-bold'>Privacy Policy</p>
            </section>
            <section>
                <button className="bg-gradient-to-t from-cyan-400 to-green-500 px-6 py-2 font-bold 
                        text-white rounded-full hover:cursor-pointer mt-20 lg:mt-40">Request Invite</button>

                    <p className='text-gray-400 pb-10 pt-8 lg:pt-22'>&copy; Digitalbank. All Right Reserved</p>
            </section>

        </section>
        </>
    )
}