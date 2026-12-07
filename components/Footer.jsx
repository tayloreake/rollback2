import Image from "next/image";
import Link from "next/link"
import React, { useState, useEffect } from "react"
import {
  BsArrowBarRight,
  BsArrowRight,
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsTwitter,
} from "react-icons/bs"
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import imageUrlBuilder from '@sanity/image-url';
import clientConfig from '../sanity/config/client-config';
// Lightweight builder from the plain public config. The full Sanity client (@sanity/client, rxjs, get-it)
// is loaded on demand below and stays out of the shared bundle.
const imageBuilder = imageUrlBuilder(clientConfig);
const urlFor = (source) => imageBuilder.image(source);
import WhatsAppButton from "./WhatsAppButton"

const Footer = ({ caseStudies = [] }) => {
  const timestamp = new Date().getTime();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [logoImage, setLogoImage] = useState(null)
  const [dynamicCaseStudies, setDynamicCaseStudies] = useState(caseStudies)

  useEffect(() => {
    const handleManualStorageChange = () => {
      try {
        const logos = localStorage.getItem("siteLogos");
        if (logos) {
          const parsedLogos = JSON.parse(logos);
          setLogoImage(parsedLogos[0]?.footerLogo);
        }
      } catch (error) {
        console.error('Error parsing site logos from localStorage:', error);
      }
    };
    
    window.addEventListener("site-logos", handleManualStorageChange);

    // Fetch case studies if none provided - with timeout and error handling
    if (caseStudies.length === 0) {
      const fetchCaseStudies = async () => {
        try {
          // Use Promise.race with timeout to prevent hanging
          const fetchPromise = (async () => {
            let { getCaseStudyBlogs } = await import('../sanity/sanity-utils');
            let studies = await getCaseStudyBlogs(3); // Fetch blogs with "Case Studies" category
            return studies || [];
          })();
          
          const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => reject(new Error('Fetch timeout')), 5000); // 5 second timeout
          });
          
          const studies = await Promise.race([fetchPromise, timeoutPromise]);
          setDynamicCaseStudies(studies);
        } catch (error) {
          console.error('Error fetching blog posts for case studies:', error);
          // Set empty array so we show "no case studies" message
          setDynamicCaseStudies([]);
        }
      };
      
      // Use setTimeout to defer the fetch and not block the render
      const timeoutId = setTimeout(() => {
        fetchCaseStudies();
      }, 1000); // 1 second delay to ensure UI loads first
      
      return () => {
        clearTimeout(timeoutId);
        window.removeEventListener("site-logos", handleManualStorageChange);
      };
    }
    
    return () => {
      window.removeEventListener("site-logos", handleManualStorageChange);
    };
  }, [caseStudies])

  return (
    <>
      <section className='bg-white text-gray-800 w-full px-2 flex flex-col items-center justify-center relative overflow-hidden'>
        
        <div className='pt-16 pb-8 container w-full relative z-10'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {/* Got any queries on moving? */}
            <div className='p-6 animate-fade-in-up'>
              <h3 className='text-[#FF5000] font-bold text-xl mb-4'>
                Got any queries on moving?
              </h3>
              <div className='space-y-3 mb-6'>
                <Link prefetch={false} className="block" href='/faq'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Frequently asked questions</p>
                  </div>
                </Link>
                <div className='flex items-center p-2'>
                  <span className='text-gray-700'>Email: </span>
                  <a href='mailto:info@taylorea.com' className='text-[#FF5000] hover:text-[#FF8A50] transition-colors duration-300 ml-2 font-semibold'>info@taylorea.com</a>
                </div>
              </div>
              
              <h3 className='text-[#FF5000] font-bold text-xl mb-4 mt-6'>
                Associations
              </h3>
              <div className='bg-white rounded-lg p-4 flex justify-center items-center'>
                <div className='text-center'>
                  <a href='https://iamovers.org' target='_blank' rel='noopener noreferrer'>
                  <Image
                    src='/assets/badges/iam-trusted-badge.png'
                    alt='IAM Trusted Moving Professional - International Association of Movers'
                    width={150}
                    height={180}
                    className='mx-auto hover-scale transition-transform duration-300'
                  />
                  </a>
                  <p className='text-xs text-gray-600 mt-2'>Trusted Moving Professional</p>
                </div>
              </div>
            </div>
            
            {/* Our Services */}
            <div className='p-6 animate-fade-in-up' style={{animationDelay: '0.1s'}}>
              <h3 className='text-[#FF5000] font-bold text-xl mb-4'>
                Our services
              </h3>
              <div className='space-y-3'>
                <Link prefetch={false} className="block" href='/services/home'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Residential Moving</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/services/office'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Office Relocation</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/services/corporate'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Corporate Staff Relocation</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/services/intl'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>International Moving</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/services/storage'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Storage Services</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/services/special'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Special Services</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/movers'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Areas We Serve</p>
                  </div>
                </Link>
              </div>
              <h4 className='text-gray-500 text-xs font-semibold uppercase tracking-wide mt-5 mb-2 px-2'>More services</h4>
              <ul className='grid grid-cols-2 gap-x-3 gap-y-1 px-2 text-sm'>
                {[
                  ['Apartment Moving', '/services/apartment-moving'],
                  ['Student Moving', '/services/student-moving'],
                  ['Packing Services', '/services/packing-services'],
                  ['Furniture Assembly', '/services/furniture-assembly'],
                  ['Same-Day Moving', '/services/same-day-moving'],
                  ['Loading & Offloading', '/services/loading-and-offloading'],
                  ['Safe & Vault Moving', '/services/safe-and-vault-moving'],
                  ['Medical & Lab Equipment', '/services/medical-and-lab-equipment-moving'],
                  ['Art & Antiques', '/services/art-and-antiques-moving'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link prefetch={false} href={href} className='block py-1 text-gray-600 hover:text-[#FF5000] transition-colors duration-300'>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* About Us */}
            <div className='p-6 animate-fade-in-up' style={{animationDelay: '0.15s'}}>
              <h3 className='text-[#FF5000] font-bold text-xl mb-4'>
                About Us
              </h3>
              <div className='space-y-3 mb-6'>
                <Link prefetch={false} className="block" href='/about'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>About Taylor Movers</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/gallery'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Gallery</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/contact'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Contact Us</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/resources'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Moving Resources</p>
                  </div>
                </Link>
                <Link prefetch={false} className="block" href='/jobs'>
                  <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                    <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                    <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300'>Jobs</p>
                  </div>
                </Link>
              </div>
              
              <h3 className='text-[#FF5000] font-bold text-xl mb-4 mt-6'>
                Case Studies
              </h3>
              <div className='space-y-3'>
                {dynamicCaseStudies && dynamicCaseStudies.length > 0 ? (
                  <>
                    {dynamicCaseStudies.slice(0, 3).map((study, index) => (
                      <Link prefetch={false} key={study._id || study.slug?.current || index} className="block" href={`/Blog/${study.slug?.current}`}>
                        <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group'>
                          <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                          <p className='text-gray-700 group-hover:text-[#FF5000] transition-colors duration-300 text-sm leading-tight'>
                            {study.blogTitle || 'Untitled Post'}
                          </p>
                        </div>
                      </Link>
                    ))}
                    
                    {/* View all link */}
                    <Link prefetch={false} className="block" href='/blog'>
                      <div className='flex items-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover-scale group mt-4 pt-4 border-t border-gray-200'>
                        <BsArrowRight size={16} className='mr-3 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                        <p className='text-gray-600 group-hover:text-[#FF5000] transition-colors duration-300 text-sm font-medium'>
                          View All Case Studies
                        </p>
                      </div>
                    </Link>
                  </>
                ) : (
                  <div className='text-center py-4'>
                    <Link prefetch={false} href='/blog'>
                      <div className='flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 group'>
                        <BsArrowRight size={16} className='mr-2 text-[#FF5000] group-hover:translate-x-1 transition-transform duration-300' />
                        <p className='text-gray-600 group-hover:text-[#FF5000] transition-colors duration-300 text-sm'>
                          Browse Case Studies
                        </p>
                      </div>
                    </Link>
                  </div>
                )}
              </div>
            </div>
            
            {/* Contact us */}
            <div className='p-6 animate-fade-in-up' style={{animationDelay: '0.2s'}}>
              <h3 className='text-[#FF5000] font-bold text-xl mb-4'>
                Contact us:
              </h3>
              <div className='space-y-4'>
                <div className='bg-gray-50 rounded-lg p-4'>
                  <p className='text-gray-700 text-sm leading-relaxed'>
                    <span className='font-semibold'>Nairobi Office:</span><br/>
                    Nazarene Complex Suite 1<br/>
                    Central Church of the Nazarene,<br/>
                    Ngong Road Nairobi KE
                  </p>
                </div>
                <div className='bg-gray-50 rounded-lg p-4'>
                  <p className='text-gray-700 text-sm leading-relaxed'>
                    <span className='font-semibold'>Warehouse:</span><br/>
                    Emerald Business Park Warehouse,<br/>
                    Kutch Road, Off Mombasa Road
                  </p>
                </div>
                <div className='bg-gray-50 rounded-lg p-4'>
                  <p className='text-gray-700 text-sm leading-relaxed'>
                    <span className='font-semibold'>Main Office:</span><br/>
                    <a href='tel:0721410517' className='text-[#FF5000] hover:text-[#FF8A50] transition-colors'>0721 410 517</a> / <a href='tel:0759222111' className='text-[#FF5000] hover:text-[#FF8A50] transition-colors'>0759 222 111</a>
                  </p>
                </div>
                <div className='bg-gray-50 rounded-lg p-4'>
                  <p className='text-gray-700 text-sm leading-relaxed'>
                    <span className='font-semibold'>WhatsApp:</span><br/>
                    <WhatsAppButton placement="footer" target='_blank' rel='noreferrer' className='text-[#FF5000] hover:text-[#FF8A50] transition-colors'>0721 410 517</WhatsAppButton>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <hr className='border border-[#313D39] w-full my-6' /> */}

        {/* Modern Footer Bottom */}
        <div className="container w-full py-8 border-t border-gray-200 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex flex-col items-center md:items-start mb-6 md:mb-0 animate-fade-in-left">
              {!logoImage ?
                <Image
                  width={200}
                  height={80}
                  className='object-contain w-[180px] md:w-[280px] hover-scale transition-all duration-300'
                  src={`/assets/General/logo.png?cb=${timestamp}`} 
                  alt='Taylor Movers Logo' 
                />
                :
                <Image
                  src={urlFor(logoImage?.image)?.url()}
                  alt={logoImage?.alt}
                  width={200}
                  height={80}
                  className='object-contain w-[180px] md:w-[280px] hover-scale transition-all duration-300'
                />
              }
              <p className="mt-4 text-lg font-semibold text-[#FF5000]">
                Experience delightful moving!
              </p>
              <p className="text-sm text-gray-600 mt-2">
                © {new Date().getFullYear()} Taylor Movers. All rights reserved.
              </p>
              {/* Developer Credit */}
              <div className="mt-4 text-xs text-gray-500 flex items-center justify-center md:justify-start">
                <span className="mr-1">♠</span>
                <span>Designed by </span>
                <span className="ml-1 text-gray-400">aceaaroncharles</span>
                <span className="ml-1">♠</span>
              </div>
            </div>
            
            <div className='flex flex-col items-center animate-fade-in-right'>
              <p className="text-lg font-semibold text-[#FF5000] mb-4">Follow Us</p>
              <div className='flex space-x-4'>
                <a
                  href='https://www.facebook.com/taylormoversea'
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Taylor Movers on Facebook"
                  className='social-icon-modern facebook-hover'
                >
                  <div className='w-12 h-12 rounded-full bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center hover-scale hover:shadow-xl transition-all duration-300 hover:bg-[#1877F2]/10'>
                    <FaFacebook size={20} className='text-[#1877F2]' />
                  </div>
                </a>
                <a
                  href='https://www.instagram.com/taylormoverske'
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Taylor Movers on Instagram"
                  className='social-icon-modern instagram-hover'
                >
                  <div className='w-12 h-12 rounded-full bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center hover-scale hover:shadow-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-[#E4405F]/10 hover:to-[#FCCC63]/10'>
                    <BsInstagram size={20} className='text-[#E4405F]' />
                  </div>
                </a>
                <a
                  href='https://twitter.com/taylormoverske'
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Taylor Movers on X"
                  className='social-icon-modern twitter-hover'
                >
                  <div className='w-12 h-12 rounded-full bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center hover-scale hover:shadow-xl transition-all duration-300 hover:bg-black/10'>
                    <RiTwitterXLine size={20} className='text-black' />
                  </div>
                </a>
                <a
                  href='https://www.linkedin.com/company/taylor-movers-ea/'
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Taylor Movers on LinkedIn"
                  className='social-icon-modern linkedin-hover'
                >
                  <div className='w-12 h-12 rounded-full bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center hover-scale hover:shadow-xl transition-all duration-300 hover:bg-[#0077B5]/10'>
                    <FaLinkedin size={20} className='text-[#0077B5]' />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Footer
