import React from 'react';

const Header = () => {
    return (
        <>
            <div className='bg-[url("./assets/Header.jpg")] bg-cover bg-no-repeat h-[80vh] w-full my-8 mx-auto relative rounded-2xl'>
                <div className='absolute flex flex-col align-start gap-y-6 max-w-lg bottom-[10%] left-10 text-white animate-fadeIn'>

                    <h2 className='font-bold text-5xl'>Order Your Favorite Food Here</h2>
                    <p className='text-sm'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur recusandae labore corporis numquam veritatis culpa nam, quibusdam non iusto eos deserunt ratione.
                    </p>
                    <div>
                        <button className='bg-white text-gray-500 py-2 px-4 rounded-3xl font-bold'>View Menu</button>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
