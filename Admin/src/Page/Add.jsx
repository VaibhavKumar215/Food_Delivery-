import React, { useState } from 'react';
import { assets } from '../assets/assets';
import axios from 'axios';
import { toast } from 'react-toastify';

const Add = ({url}) => {
  const [image, setImage] = useState(null);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    formData.append('image', image);

    const response = await axios.post(`${url}/api/food/add`, formData);
    if (response.data.success) {
      event.target.res 
      setImage(null);
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  };

  return (
    <>
      <div className="w-11/12 m-2 text-gray-600 md:mx-10">
        <form action="post" onSubmit={onSubmitHandler} className="flex flex-col gap-y-4">
          <div className="flex flex-col gap-y-2">
            <p className="font-medium">Upload Image</p>
            <label htmlFor="image" className="w-20 cursor-pointer">
              <img src={image ? URL.createObjectURL(image) : assets.upload} alt="" className="w-full object-contain" />
            </label>
            <input type="file" id="image" hidden required onChange={(e) => setImage(e.target.files[0])}/>
          </div>
          <div className="flex flex-col gap-y-2">
            <p className="font-medium">Product name</p>
            <input type="text" name="name" required placeholder="Type here" className="p-1 border-2 w-[max(40%,280px)]"/>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-medium">Product description</p>
            <textarea name="description" rows="6" placeholder="Write description about the product" required className="p-2 border-2 w-[max(40%,280px)]"></textarea>
          </div>
          <div className="flex gap-y-20">
            <div className="flex flex-col gap-2">
              <p className="font-medium">Product category</p>
              <select name="category" className="max-w-32 p-1 border-2">
                <optgroup label="Veg/Non-veg">
                  <option value="Salad">Salad</option>
                  <option value="Rolls">Rolls</option>
                  <option value="Deserts">Deserts</option>
                  <option value="Sandwich">Sandwich</option>
                  <option value="Cake">Cake</option>
                  <option value="Pure veg">Pure veg</option>
                  <option value="Pasta">Pasta</option>
                  <option value="Noodles">Noodles</option>
                  <option value="Pizza">Pizza</option>
                  <option value="Chicken">Chicken</option>
                </optgroup>
              </select>
            </div>
            <div className="flex flex-col gap-y-2">
              <p className="font-medium">Product price</p>
              <input type="number" name="price" min="0" placeholder="₹ 100" className="max-w-32 p-1 border-2"/>
            </div>
          </div>
          <button type="submit" className="max-w-32 bg-black text-white cursor-pointer font-medium p-1 mt-5">
            ADD
          </button>
        </form>
      </div>
    </>
  );
};

export default Add;