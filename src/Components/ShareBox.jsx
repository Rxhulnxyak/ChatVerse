import React, { useState } from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { BsLink45Deg, BsX } from "react-icons/bs";

function ShareBox({ link, showShareBox, darkMode }) {
    const [copy, setCopy] = useState("Copy");

    const copyLink = () => {
        // Implement logic to copy link to clipboard
        navigator.clipboard.writeText(link)
            .then(() => setCopy("Copied"))
            .catch((error) => setCopy('Failed to copy'));

        setTimeout(() => {
            setCopy('Copy'); // Clear the message after 3 seconds
        }, 3000);
    };

    const hideShareBox = () => {
        showShareBox(false);
    };

    return (
        <>
            <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in' onClick={hideShareBox}>
                <div
                    className={`rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl smooth-transition backdrop-blur-xl border animate-scale-in ${
                        darkMode
                            ? 'bg-[#1a1f2e]/95 border-slate-700/50 text-white'
                            : 'bg-white/95 border-white/50 text-slate-900'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className='flex justify-between items-center mb-6'>
                        <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            Share Room
                        </h2>
                        <button
                            onClick={hideShareBox}
                            className={`p-2 rounded-full smooth-transition ${
                                darkMode
                                    ? 'hover:bg-slate-800 text-slate-400 hover:text-white'
                                    : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                            }`}
                            aria-label="Close"
                        >
                            <BsX size={28} />
                        </button>
                    </div>

                    {/* Social Icons */}
                    <div className='flex justify-around mb-6 px-4'>
                        <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${link}&title=react-chat`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='p-3 rounded-full smooth-transition hover:scale-110 active:scale-95 bg-blue-600 hover:bg-blue-700'
                        >
                            <FaFacebook className='text-white' size={24} />
                        </a>
                        <a
                            href={`https://twitter.com/intent/tweet?url=${link}&text=react-chat`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='p-3 rounded-full smooth-transition hover:scale-110 active:scale-95 bg-sky-500 hover:bg-sky-600'
                        >
                            <FaTwitter className='text-white' size={24} />
                        </a>
                        <a
                            href={`https://www.linkedin.com/shareArticle?url=${link}&title=react-chat&summary=Join-room`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='p-3 rounded-full smooth-transition hover:scale-110 active:scale-95 bg-blue-700 hover:bg-blue-800'
                        >
                            <FaLinkedin className='text-white' size={24} />
                        </a>
                        <a
                            href={`https://api.whatsapp.com/send?text=react-chat+${link}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='p-3 rounded-full smooth-transition hover:scale-110 active:scale-95 bg-green-600 hover:bg-green-700'
                        >
                            <FaWhatsapp className='text-white' size={24} />
                        </a>
                        <a
                            href={`https://www.instagram.com/?url=${link}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='p-3 rounded-full smooth-transition hover:scale-110 active:scale-95 bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                        >
                            <FaInstagram className='text-white' size={24} />
                        </a>
                    </div>

                    {/* Copy Link Section */}
                    <div className='mb-6'>
                        <label
                            className={`block text-sm font-semibold mb-2 ${
                                darkMode ? 'text-slate-300' : 'text-slate-700'
                            }`}
                        >
                            Copy Link
                        </label>
                        <div
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 smooth-transition ${
                                darkMode
                                    ? 'bg-slate-800/50 border-slate-700'
                                    : 'bg-slate-50 border-slate-200'
                            }`}
                        >
                            <BsLink45Deg
                                size={24}
                                className={darkMode ? 'text-slate-400' : 'text-slate-600'}
                            />
                            <input
                                type='text'
                                value={link}
                                readOnly
                                className={`flex-1 bg-transparent outline-none text-sm ${
                                    darkMode ? 'text-slate-300' : 'text-slate-700'
                                }`}
                            />
                        </div>
                    </div>

                    {/* Copy Button */}
                    <button
                        onClick={copyLink}
                        className={`w-full py-3 px-6 rounded-xl font-semibold smooth-transition shadow-lg ${
                            copy === 'Copied'
                                ? 'bg-green-600 hover:bg-green-700'
                                : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
                        } text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]`}
                    >
                        {copy}
                    </button>
                </div>
            </div>
        </>
    );
}

export default ShareBox;
