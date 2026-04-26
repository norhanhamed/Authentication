import { useState } from "react";
import global from '../../assets/Frame.png'
import logo from '../../assets/logo.png'

export default function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        country: "",
        accountType: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(form);
    };

    return (
        <div className="min-h-screen flex flex-col-reverse lg:flex-row ">

            {/* LEFT SIDE */}
            <div className="w-full lg:w-1/2 flex items-center justify-center lg:order-1 p-4 lg:p-6 bg-white z-50">
                <div className="w-full max-w-md p-5 rounded-2xl shadow-lg -mt-30 lg:mt-0 z-50  lg:shadow-none ">

                    {/* Tabs */}
                    <div className="flex mb-6 bg-gray-200 rounded-full p-1">
                        <button className="flex-1 py-2 rounded-full bg-black text-white">
                            إنشاء حساب
                        </button>
                        <button className="flex-1 py-2 rounded-full text-gray-600">
                            تسجيل دخول
                        </button>
                    </div>

                    <h2 className="text-2xl font-bold mb-2 text-right">  إنشاء حساب جديد</h2>
                    <p className="text-gray-500 text-right mb-6">املأ البيانات التالية لإنشاء حساب جديد</p>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Name + Email */}
                        <div className="flex gap-3">
                            <input
                                type="email"
                                name="email"
                                placeholder="ادخل البريد الإلكتروني"
                                onChange={handleChange}
                                className="w-1/2 p-3 border text-right  rounded-lg outline-none"
                            />
                            <input
                                type="text"
                                name="name"
                                placeholder="ادخل الاسم"
                                onChange={handleChange}
                                className="w-1/2 p-3 border text-right rounded-lg outline-none"
                            />

                        </div>

                        {/* Phone + Country */}
                        <div className="flex gap-3">
                            <select
                                name="country"
                                onChange={handleChange}
                                className="w-1/2 p-3 border text-right text-[#9CA3AF] rounded-lg outline-none"
                            >
                                <option>حدد الدولة</option>
                                <option>مصر</option>
                                <option>السعودية</option>
                            </select>
                            <input
                                type="text"
                                name="phone"
                                placeholder="رقم الجوال"
                                onChange={handleChange}
                                className="w-1/2 p-3 border text-right rounded-lg outline-none"
                            />

                        </div>

                        {/* Account Type */}
                        <select
                            name="accountType"
                            onChange={handleChange}
                            className="w-full p-3 border text-right rounded-lg outline-none"
                        >
                            <option>حدد نوع الحساب</option>
                            <option>لاعب</option>
                            <option>مدرب</option>
                        </select>

                        {/* Password */}
                        <input
                            type="password"
                            name="password"
                            placeholder="ادخل كلمة المرور"
                            onChange={handleChange}
                            className="w-full p-3 border text-right rounded-lg outline-none"
                        />

                        {/* Confirm Password */}
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="تأكيد كلمة المرور"
                            onChange={handleChange}
                            className="w-full p-3 border text-right rounded-lg outline-none"
                        />

                        {/* Checkbox */}
                        <div className="flex gap-2 items-center justify-end text-sm">
                            <span>الموافقة على الشروط والأحكام</span>
                            <input type="checkbox" />

                        </div>

                        {/* Button */}
                        <button className="w-full py-3 rounded-lg text-white bg-gradient-to-r from-green-400 to-blue-500">
                            إنشاء حساب
                        </button>
                    </form>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className=" z-0 w-full flex lg:w-1/2 lg:flex items-start lg:pt-50 justify-center pb-36 lg:pb-0 relative order-1 lg:order-2 bg-gradient-to-br from-green-400 to-blue-500 bg-opacity-10 text-black p-10 ">

                {/* Circle decoration */}
                <div className="absolute w-72 h-72 bg-white opacity-10 rounded-full bottom-10 left-10"></div>

                <div className="text-right max-w-md">
                    <div className="flex gap-3 justify-end items-center pb-4">
                         <div className="flex gap-3 justify-end items-center">
                        <p className="mb-4 underline text-lg">تعرف على HAT-TRICK</p>
                        <img src={global} alt="" className="w-[30px] h-[30px]" />
                    </div>
                    <img src={logo} alt="" />
                    </div>
                   

                    <h1 className="text-3xl font-bold mb-4 ">
                        .رحلتك في عالم كرة القدم تبدأ هنا
                    </h1>
                    <p className="text-sm opacity-90 text-right">
انضم إلى آلاف اللاعبين والمدربين والكشافين
الذين يبنون مسيرتهم المهنية على منصة اكتشاف المواهب الرائدة في العالم.                    </p>
                </div>
            </div>
        </div>
    );
}