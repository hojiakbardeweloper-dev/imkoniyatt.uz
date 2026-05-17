// ============================================
// TO'LIQ PLATFORMA - BARCHA KURSLAR
// ============================================
// ============================================
// TELEGRAM KANAL LINKLI MODAL OYNA
// ============================================

window.addEventListener('load', function() {
    setTimeout(function() {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.85);
            z-index: 9999;
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: 'Inter', sans-serif;
        `;
        
        modal.innerHTML = `
            <div style="
                background: linear-gradient(145deg, #1a1a2e, #0f0f1a);
                border-radius: 28px;
                max-width: 500px;
                width: 90%;
                padding: 2rem;
                text-align: center;
                border: 1px solid #10b981;
                box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                animation: fadeInUp 0.4s ease;
            ">
                <div style="font-size: 4rem;">📢</div>
                <h2 style="color: #10b981; margin: 1rem 0;">IMKONIYAT</h2>
                <p style="color: #aaa; margin-bottom: 1rem;">info@imkoniyat.uz</p>
                
                <div style="background: rgba(16,185,129,0.1); padding: 1rem; border-radius: 16px; margin: 1rem 0;">
                    <h3 style="color: #10b981;">🎓 JONLI ONLINE DARSLAR</h3>
                    <p>📅 <strong>Dushanba</strong> va <strong>Chorshanba</strong> kunlari</p>
                    <p>📚 Har bir moduldan jonli darslar o'tiladi!</p>
                    <p>✅ Qatnashish <strong>bepul</strong></p>
                    <p>✅ Savollaringizni jonli ravishda bering</p>
                </div>
                
                <div style="margin: 1.5rem 0;">
                    <p style="color: #10b981; margin-bottom: 0.5rem;">📱 Savol va takliflar uchun:</p>
                    <p style="color: #fff; background: rgba(16,185,129,0.2); padding: 8px; border-radius: 12px; display: inline-block;">
                        <i class="fab fa-telegram"></i> @WEB_DEV_11
                    </p>
                </div>
                
                <a href="https://t.me/+UcbcRlOaPFw2ZjIy" target="_blank" style="
                    background: linear-gradient(135deg, #10b981, #059669);
                    border: none;
                    padding: 14px 35px;
                    border-radius: 50px;
                    color: white;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    text-decoration: none;
                    display: inline-block;
                    margin-top: 0.5rem;
                ">
                    <i class="fab fa-telegram"></i> Telegram kanalga o'tish
                </a>
                
                <button id="closeModalBtn" style="
                    background: transparent;
                    border: 1px solid #10b981;
                    padding: 12px 30px;
                    border-radius: 50px;
                    color: #10b981;
                    font-size: 0.9rem;
                    font-weight: 500;
                    cursor: pointer;
                    margin-top: 1rem;
                    margin-left: 0.5rem;
                ">Yopish</button>
            </div>
        `;
        
        // Animatsiya qo'shish
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(modal);
        
        document.getElementById('closeModalBtn').onclick = function() {
            modal.remove();
        };
        
        modal.onclick = function(e) {
            if (e.target === modal) modal.remove();
        };
    }, 500);
});
const LESSONS_DATA = {
    // ===== FRONTEND KURSLARI =====
    // ===== HTML (26 ta) =====
    html5: [
        { id: "html_1", title: "1. WEB haqida", description: "World Wide Web nima? Qanday ishlaydi?", videoUrl: "https://www.youtube.com/embed/E9OKpacyUSc", icon: "fab fa-html5" },
        { id: "html_2", title: "2. Kirish", description: "HTML ga qisqacha kirish.", videoUrl: "https://www.youtube.com/embed/_j7yneg6if0", icon: "fab fa-html5" },
        { id: "html_3", title: "3. Development Environment", description: "Dasturlash muhitini sozlash.", videoUrl: "https://www.youtube.com/embed/M6AS_IdZK7s", icon: "fab fa-html5" },
        { id: "html_4", title: "4. Hujjat strukturasi", description: "HTML hujjatining asosiy tuzilishi.", videoUrl: "https://www.youtube.com/embed/1Bmqo8tsOq8", icon: "fab fa-html5" },
        { id: "html_5", title: "5. Elementlar va attribute'lar", description: "HTML elementlari va atributlari.", videoUrl: "https://www.youtube.com/embed/jMermL9QA48", icon: "fab fa-html5" },
        { id: "html_6", title: "6. Headings", description: "Sarlavha teglari (h1-h6).", videoUrl: "https://www.youtube.com/embed/dgcyvjQiJnQ", icon: "fab fa-html5" },
        { id: "html_7", title: "7. Paragraphs", description: "Matn va xatboshilar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/kc6Nv56oeX4", icon: "fab fa-html5" },
        { id: "html_8", title: "8. Styles", description: "HTML da stil (style) berish.", videoUrl: "https://www.youtube.com/embed/o2ghjG7a5ik", icon: "fab fa-html5" },
        { id: "html_9", title: "9. Formatting", description: "Matnni formatlash teglari.", videoUrl: "https://www.youtube.com/embed/3iu0XhZpr_U", icon: "fab fa-html5" },
        { id: "html_10", title: "10. Comments", description: "Izohlar qoldirish.", videoUrl: "https://www.youtube.com/embed/E62HTPMCYSE", icon: "fab fa-html5" },
        { id: "html_11", title: "11. CSS 1-qism", description: "CSS ga kirish.", videoUrl: "https://www.youtube.com/embed/L9GXV5ze6rk", icon: "fab fa-html5" },
        { id: "html_12", title: "12. CSS 2-qism", description: "CSS davomi.", videoUrl: "https://www.youtube.com/embed/ehmdzmoBvCc", icon: "fab fa-html5" },
        { id: "html_13", title: "13. Links", description: "Havolalar (a tegi).", videoUrl: "https://www.youtube.com/embed/57Ewq8zWEO0", icon: "fab fa-html5" },
        { id: "html_14", title: "14. Images", description: "Rasmlar (img tegi).", videoUrl: "https://www.youtube.com/embed/23ivG1_qiJo", icon: "fab fa-html5" },
        { id: "html_15", title: "15. Tables", description: "Jadvallar (table, tr, td).", videoUrl: "https://www.youtube.com/embed/XraUa_ETJg0", icon: "fab fa-html5" },
        { id: "html_16", title: "16. Lists", description: "Ro'yxatlar (ul, ol, li).", videoUrl: "https://www.youtube.com/embed/jTV086eC0GY", icon: "fab fa-html5" },
        { id: "html_17", title: "17. ID", description: "ID atributi.", videoUrl: "https://www.youtube.com/embed/LUcOAoEhagM", icon: "fab fa-html5" },
        { id: "html_18", title: "18. Class", description: "Class atributi.", videoUrl: "https://www.youtube.com/embed/kWDW_IiyuPE", icon: "fab fa-html5" },
        { id: "html_19", title: "19. Block va Inline", description: "Blok va qator elementlar.", videoUrl: "https://www.youtube.com/embed/VRnb0W8F27Q", icon: "fab fa-html5" },
        { id: "html_20", title: "20. Div va Span", description: "Div va span teglari.", videoUrl: "https://www.youtube.com/embed/7MMHoURrJj4", icon: "fab fa-html5" },
        { id: "html_21", title: "21. Forms 1-qism", description: "Formalar bilan ishlash, 1-qism.", videoUrl: "https://www.youtube.com/embed/RcBKrQUtqWk", icon: "fab fa-html5" },
        { id: "html_22", title: "22. Forms 2-qism", description: "Formalar bilan ishlash, 2-qism.", videoUrl: "https://www.youtube.com/embed/px8yVVPtEnI", icon: "fab fa-html5" },
        { id: "html_23", title: "23. Forms 3-qism", description: "Formalar bilan ishlash, 3-qism.", videoUrl: "https://www.youtube.com/embed/fYZgitw_XnA", icon: "fab fa-html5" },
        { id: "html_24", title: "24. Layout va Semantics", description: "Sahifa tuzilishi va semantik teglar.", videoUrl: "https://www.youtube.com/embed/xKA9pHN3ao0", icon: "fab fa-html5" },
        { id: "html_25", title: "25. Head", description: "Head bo'limi va undagi teglar.", videoUrl: "https://www.youtube.com/embed/YqjSnwfsiiY", icon: "fab fa-html5" },
        { id: "html_26", title: "26. Audio, Video", description: "Multimedia elementlari.", videoUrl: "https://www.youtube.com/embed/U_mBrFiClvw", icon: "fab fa-html5" }
    ],
     // ===== CSS (63 ta) =====
    css3: [
        { id: "css_1", title: "1. Kirish", description: "CSS ga kirish.", videoUrl: "https://www.youtube.com/embed/KPPhQ0F-SDY", icon: "fab fa-css3-alt" },
        { id: "css_2", title: "2. CSS haqida. Kurs loyihasi", description: "CSS nima? Kurs loyihasi.", videoUrl: "https://www.youtube.com/embed/U7Mq0paFXlA", icon: "fab fa-css3-alt" },
        { id: "css_3", title: "3. HTML hujjat va CSS. Loyiha strukturasi", description: "HTML va CSS. Loyiha strukturasi.", videoUrl: "https://www.youtube.com/embed/0nz5wXX_ppw", icon: "fab fa-css3-alt" },
        { id: "css_4", title: "4. Selectors (Tanlab oluvchilar)", description: "Tanlab oluvchilar.", videoUrl: "https://www.youtube.com/embed/0UsPKt4gU9I", icon: "fab fa-css3-alt" },
        { id: "css_5", title: "5. Comments (Izohlar)", description: "Izohlar.", videoUrl: "https://www.youtube.com/embed/qxQhz9RW3YE", icon: "fab fa-css3-alt" },
        { id: "css_6", title: "6. Specificity (O'ziga xoslik)", description: "O'ziga xoslik.", videoUrl: "https://www.youtube.com/embed/7k4QXZ0fbc0", icon: "fab fa-css3-alt" },
        { id: "css_7", title: "7. Inheritance (Meros olish)", description: "Meros olish.", videoUrl: "https://www.youtube.com/embed/Q2hfLLQhjsc", icon: "fab fa-css3-alt" },
        { id: "css_8", title: "8. Combinators (Kombinatorlar)", description: "Kombinatorlar.", videoUrl: "https://www.youtube.com/embed/p_IuBg43k6k", icon: "fab fa-css3-alt" },
        { id: "css_9", title: "9. Class va combined", description: "Class'lar va qo'shma selektorlar.", videoUrl: "https://www.youtube.com/embed/uvefHirWsG4", icon: "fab fa-css3-alt" },
        { id: "css_10", title: "10. Class yoki ID", description: "Class yoki ID. !important.", videoUrl: "https://www.youtube.com/embed/OymOhpWz0hU", icon: "fab fa-css3-alt" },
        { id: "css_11", title: "11. Loyihani yaxshilash", description: "CSS asoslari yordamida loyihani yaxshilash.", videoUrl: "https://www.youtube.com/embed/3CymgP8fUUY", icon: "fab fa-css3-alt" },
        { id: "css_12", title: "12. Box model", description: "Quti modeli. Margin, Padding, Border.", videoUrl: "https://www.youtube.com/embed/WKUqpFVQnj8", icon: "fab fa-css3-alt" },
        { id: "css_13", title: "13. Margin collapsing", description: "Margin collapsing. Shorthands.", videoUrl: "https://www.youtube.com/embed/u2yKLRL3chY", icon: "fab fa-css3-alt" },
        { id: "css_14", title: "14. Height, Width", description: "Balandlik, kenglik. Max/Min.", videoUrl: "https://www.youtube.com/embed/1j2jyuzpvGs", icon: "fab fa-css3-alt" },
        { id: "css_15", title: "15. Display", description: "Display xossasi.", videoUrl: "https://www.youtube.com/embed/M-0OR6E51pM", icon: "fab fa-css3-alt" },
        { id: "css_16", title: "16. Text align, Float", description: "Text align, Vertical align va Float.", videoUrl: "https://www.youtube.com/embed/69VWgCVJ7Bo", icon: "fab fa-css3-alt" },
        { id: "css_17", title: "17. Text decoration", description: "Text decoration. Pseudo classes.", videoUrl: "https://www.youtube.com/embed/fEjwgMUvW1E", icon: "fab fa-css3-alt" },
        { id: "css_18", title: "18. Loyiha 1-qism", description: "Asosiy xossalar yordamida loyihani yaxshilash (1-qism).", videoUrl: "https://www.youtube.com/embed/WnoCk0YI36k", icon: "fab fa-css3-alt" },
        { id: "css_19", title: "19. Loyiha 2-qism", description: "Asosiy xossalar yordamida loyihani yaxshilash (2-qism).", videoUrl: "https://www.youtube.com/embed/KS3Va_LmS4U", icon: "fab fa-css3-alt" },
        { id: "css_20", title: "20. Loyiha 3-qism", description: "Asosiy xossalar yordamida loyihani yaxshilash (3-qism).", videoUrl: "https://www.youtube.com/embed/mJq81TLdH9E", icon: "fab fa-css3-alt" },
        { id: "css_21", title: "21. Joylashish", description: "Joylashish va static qiymati.", videoUrl: "https://www.youtube.com/embed/2vnZeG8Cwcg", icon: "fab fa-css3-alt" },
        { id: "css_22", title: "22. Relative va Fixed", description: "Relative va Fixed.", videoUrl: "https://www.youtube.com/embed/fU44BYrxk98", icon: "fab fa-css3-alt" },
        { id: "css_23", title: "23. Absolute va Sticky", description: "Absolute va Sticky.", videoUrl: "https://www.youtube.com/embed/HQnSWvz-R0w", icon: "fab fa-css3-alt" },
        { id: "css_24", title: "24. Z-index va Overflow", description: "Z-index va Overflow.", videoUrl: "https://www.youtube.com/embed/AL9Iuzust7I", icon: "fab fa-css3-alt" },
        { id: "css_25", title: "25. Loyiha", description: "Positioning yordamida loyihani yaxshilash.", videoUrl: "https://www.youtube.com/embed/tNxglenCca4", icon: "fab fa-css3-alt" },
        { id: "css_26", title: "26. Background", description: "Background xossalari.", videoUrl: "https://www.youtube.com/embed/9xtKs3eqSuM", icon: "fab fa-css3-alt" },
        { id: "css_27", title: "27. Styling images", description: "Rasmlarni stillash.", videoUrl: "https://www.youtube.com/embed/lJgrsg7frnQ", icon: "fab fa-css3-alt" },
        { id: "css_28", title: "28. Gradient va Filterlar", description: "Gradient va Filterlar.", videoUrl: "https://www.youtube.com/embed/Cyzt81nvVcM", icon: "fab fa-css3-alt" },
        { id: "css_29", title: "29. Loyiha", description: "Rasmlar yordamida loyihani yaxshilash.", videoUrl: "https://www.youtube.com/embed/l42-781rgOE", icon: "fab fa-css3-alt" },
        { id: "css_30", title: "30. Formalarga style (1)", description: "Formalarga style berish (1-qism).", videoUrl: "https://www.youtube.com/embed/OSzIs4NdWEo", icon: "fab fa-css3-alt" },
        { id: "css_31", title: "31. Formalarga style (2)", description: "Formalarga style berish (2-qism).", videoUrl: "https://www.youtube.com/embed/toSPnMu9PVQ", icon: "fab fa-css3-alt" },
        { id: "css_32", title: "32. Loyiha", description: "Formalar yordamida loyihani yaxshilash.", videoUrl: "https://www.youtube.com/embed/_NJY7VbF8Kw", icon: "fab fa-css3-alt" },
        { id: "css_33", title: "33. O'lchov birliklari", description: "O'lchov birliklari.", videoUrl: "https://www.youtube.com/embed/uyY6JoILzS4", icon: "fab fa-css3-alt" },
        { id: "css_34", title: "34. Foiz (%)", description: "Foiz o'lchov birligi.", videoUrl: "https://www.youtube.com/embed/gJdlxBua_F8", icon: "fab fa-css3-alt" },
        { id: "css_35", title: "35. em birligi", description: "em o'lchov birligi.", videoUrl: "https://www.youtube.com/embed/1MUBPJ7sKz0", icon: "fab fa-css3-alt" },
        { id: "css_36", title: "36. rem birligi", description: "rem o'lchov birligi.", videoUrl: "https://www.youtube.com/embed/lZVj3LTNm-A", icon: "fab fa-css3-alt" },
        { id: "css_37", title: "37. Viewport", description: "Viewport o'lchov birligi.", videoUrl: "https://www.youtube.com/embed/BvQc3E80cww", icon: "fab fa-css3-alt" },
        { id: "css_38", title: "38. Loyiha", description: "Units yordamida loyihani yaxshilash.", videoUrl: "https://www.youtube.com/embed/0CGkww2SJB4", icon: "fab fa-css3-alt" },
        { id: "css_39", title: "39. RWD", description: "Responsive Web Design.", videoUrl: "https://www.youtube.com/embed/Zts7IrRfe-c", icon: "fab fa-css3-alt" },
        { id: "css_40", title: "40. Media queries", description: "Media queries.", videoUrl: "https://www.youtube.com/embed/OaJqZX3YGv4", icon: "fab fa-css3-alt" },
        { id: "css_41", title: "41. Breakpoints", description: "Breakpoints.", videoUrl: "https://www.youtube.com/embed/GrXdH78-QrM", icon: "fab fa-css3-alt" },
        { id: "css_42", title: "42. Loyiha 1-qism", description: "RWD yordamida loyihani yaxshilash (1-qism).", videoUrl: "https://www.youtube.com/embed/FpwgBDx6Uos", icon: "fab fa-css3-alt" },
        { id: "css_43", title: "43. Loyiha 2-qism", description: "RWD yordamida loyihani yaxshilash (2-qism).", videoUrl: "https://www.youtube.com/embed/ihua653WqEg", icon: "fab fa-css3-alt" },
        { id: "css_44", title: "44. Fonts", description: "Shriftlar.", videoUrl: "https://www.youtube.com/embed/_Rhv5VdZTSo", icon: "fab fa-css3-alt" },
        { id: "css_45", title: "45. Yangi font", description: "Yangi font qo'shish.", videoUrl: "https://www.youtube.com/embed/3vQNuan5670", icon: "fab fa-css3-alt" },
        { id: "css_46", title: "46. Local font", description: "Local font qo'shish.", videoUrl: "https://www.youtube.com/embed/ca0XQOicBOc", icon: "fab fa-css3-alt" },
        { id: "css_47", title: "47. Font xossalari", description: "Font xossalari.", videoUrl: "https://www.youtube.com/embed/MrS3rePyXmY", icon: "fab fa-css3-alt" },
        { id: "css_48", title: "48. Loyiha", description: "Fonts yordamida loyihani yaxshilash.", videoUrl: "https://www.youtube.com/embed/8tZy85j43jw", icon: "fab fa-css3-alt" },
        { id: "css_49", title: "49. 2D transforms", description: "2D transforms.", videoUrl: "https://www.youtube.com/embed/XZ2mOhJygJY", icon: "fab fa-css3-alt" },
        { id: "css_50", title: "50. 3D transforms", description: "3D transforms.", videoUrl: "https://www.youtube.com/embed/KM5qHfPsDqU", icon: "fab fa-css3-alt" },
        { id: "css_51", title: "51. Transitions", description: "Transitions.", videoUrl: "https://www.youtube.com/embed/IL_7vzcmkJs", icon: "fab fa-css3-alt" },
        { id: "css_52", title: "52. Animations 1-qism", description: "Animations (1-qism).", videoUrl: "https://www.youtube.com/embed/js-Te68zyu8", icon: "fab fa-css3-alt" },
        { id: "css_53", title: "53. Animations 2-qism", description: "Animations (2-qism).", videoUrl: "https://www.youtube.com/embed/2R3ynMxBGc0", icon: "fab fa-css3-alt" },
        { id: "css_54", title: "54. Loyiha", description: "CSS Advanced yordamida loyihani yaxshilash.", videoUrl: "https://www.youtube.com/embed/3SxxV_WRJIY", icon: "fab fa-css3-alt" },
        { id: "css_55", title: "55. Flexbox asoslari", description: "Flexbox asoslari.", videoUrl: "https://www.youtube.com/embed/j06i3epVpsI", icon: "fab fa-css3-alt" },
        { id: "css_56", title: "56. Flexbox direction", description: "flex-direction, flex-wrap, flex-flow.", videoUrl: "https://www.youtube.com/embed/1Jt-JFYtKmo", icon: "fab fa-css3-alt" },
        { id: "css_57", title: "57. Flexbox align", description: "align-items va align-content.", videoUrl: "https://www.youtube.com/embed/HQsWXyz0kuo", icon: "fab fa-css3-alt" },
        { id: "css_58", title: "58. Flexbox order", description: "order, flex-grow va flex-shrink.", videoUrl: "https://www.youtube.com/embed/FIMkl5WTsY8", icon: "fab fa-css3-alt" },
        { id: "css_59", title: "59. Flexbox flex-basis", description: "flex-basis, flex va align-self.", videoUrl: "https://www.youtube.com/embed/BhBCut4sP70", icon: "fab fa-css3-alt" },
        { id: "css_60", title: "60. Loyiha", description: "Flexbox yordamida loyihani yaxshilash.", videoUrl: "https://www.youtube.com/embed/8ObQlXKIUCc", icon: "fab fa-css3-alt" },
        { id: "css_61", title: "61. CSS Grid", description: "CSS Grid.", videoUrl: "https://www.youtube.com/embed/tc_W8ZGiVv4", icon: "fab fa-css3-alt" },
        { id: "css_62", title: "62. Best practices", description: "Best practices.", videoUrl: "https://www.youtube.com/embed/BE4MO4QP4BI", icon: "fab fa-css3-alt" },
        { id: "css_63", title: "63. Loyihani yakunlash", description: "Yakuniy loyiha.", videoUrl: "https://www.youtube.com/embed/lf1B94_gRkY", icon: "fab fa-css3-alt" }
    ],
    // ===== SASS (18 ta) =====
    sass: [
        { id: "sass_1", title: "SASS | 1. Kirish", description: "SASS ga kirish.", videoUrl: "https://www.youtube.com/embed/yRqEEkryraE", icon: "fab fa-sass" },
        { id: "sass_2", title: "SASS | 2. SASS va SCSS", description: "SASS va SCSS farqlari.", videoUrl: "https://www.youtube.com/embed/Lj0L3sk-5Ws", icon: "fab fa-sass" },
        { id: "sass_3", title: "SASS | 3. SASS'ni o'rnatib olish", description: "SASS ni o'rnatish va ishga tushirish.", videoUrl: "https://www.youtube.com/embed/hEoDScO5H8M", icon: "fab fa-sass" },
        { id: "sass_4", title: "SASS | 4. Tanlab oluvchilar (selectors)", description: "SASS da selektorlar.", videoUrl: "https://www.youtube.com/embed/xvtTXTHQrvk", icon: "fab fa-sass" },
        { id: "sass_5", title: "SASS | 5. Xossalar (properties)", description: "SASS xossalari.", videoUrl: "https://www.youtube.com/embed/knB2HZz906g", icon: "fab fa-sass" },
        { id: "sass_6", title: "SASS | 6. O'zgaruvchilar (variables)", description: "SASS o'zgaruvchilari.", videoUrl: "https://www.youtube.com/embed/sekTNs29Tb8", icon: "fab fa-sass" },
        { id: "sass_7", title: "SASS | 7. Arifmetik amallar", description: "SASS da arifmetik amallar.", videoUrl: "https://www.youtube.com/embed/78J-wyrXUSQ", icon: "fab fa-sass" },
        { id: "sass_8", title: "SASS | 8. Ro'yhatlar (lists)", description: "SASS ro'yxatlari.", videoUrl: "https://www.youtube.com/embed/pgIuEEbckpE", icon: "fab fa-sass" },
        { id: "sass_9", title: "SASS | 9. Map'dan foydalanish", description: "SASS map'lar.", videoUrl: "https://www.youtube.com/embed/7QjbjSYtHmQ", icon: "fab fa-sass" },
        { id: "sass_10", title: "SASS | 10. Izohlar & maxsus funksiyalar", description: "Izohlar va funksiyalar.", videoUrl: "https://www.youtube.com/embed/fmd9FdzCebs", icon: "fab fa-sass" },
        { id: "sass_11", title: "SASS | 11. Parent selector va interpolation", description: "Parent selector va interpolation.", videoUrl: "https://www.youtube.com/embed/kv7zcHOAk0s", icon: "fab fa-sass" },
        { id: "sass_12", title: "SASS | 12. At (@) qoidasi (1-qism)", description: "@ qoidalari 1-qism.", videoUrl: "https://www.youtube.com/embed/E1_jBECNWG4", icon: "fab fa-sass" },
        { id: "sass_13", title: "SASS | 13. At (@) qoidasi (2-qism)", description: "@ qoidalari 2-qism.", videoUrl: "https://www.youtube.com/embed/L6HpA3NIXm8", icon: "fab fa-sass" },
        { id: "sass_14", title: "SASS | 14. At (@) qoidasi (3-qism)", description: "@ qoidalari 3-qism.", videoUrl: "https://www.youtube.com/embed/PNaKpuYtVCg", icon: "fab fa-sass" },
        { id: "sass_15", title: "SASS | 15. Oqim boshqaruvi (flow control)", description: "Oqim boshqaruvi.", videoUrl: "https://www.youtube.com/embed/IlRMrOgyslg", icon: "fab fa-sass" },
        { id: "sass_16", title: "SASS | 16. Built-in modules", description: "Built-in modullar.", videoUrl: "https://www.youtube.com/embed/AKyIWT4S35M", icon: "fab fa-sass" },
        { id: "sass_17", title: "SASS | 17. Loyiha", description: "Amaliy loyiha.", videoUrl: "https://www.youtube.com/embed/RVDiX1M7Z6E", icon: "fab fa-sass" },
        { id: "sass_18", title: "SASS | 18. Kurs yakuni", description: "SASS kursini yakunlash.", videoUrl: "https://www.youtube.com/embed/jSCnli72pJ0", icon: "fab fa-sass" }
    ],
    // ===== JS ASOSLARI (30 ta) =====
    js_asoslari: [
        { id: "js_as_1", title: "Javascript asoslari | 1. Kirish", description: "JavaScript ga kirish.", videoUrl: "https://www.youtube.com/embed/q8yclECd9CY", icon: "fab fa-js" },
        { id: "js_as_2", title: "Javascript asoslari | 2. Javascript va uning versiyalari", description: "JavaScript versiyalari.", videoUrl: "https://www.youtube.com/embed/4aDeGEntGFw", icon: "fab fa-js" },
        { id: "js_as_3", title: "Javascript asoslari | 3. Salom dunyo!", description: "Birinchi JavaScript dasturi.", videoUrl: "https://www.youtube.com/embed/tuh2r2lTcmE", icon: "fab fa-js" },
        { id: "js_as_4", title: "Javascript asoslari | 4. Qiymatlar va o'zgaruvchilar", description: "O'zgaruvchilar va qiymatlar.", videoUrl: "https://www.youtube.com/embed/0WT9klSJl38", icon: "fab fa-js" },
        { id: "js_as_5", title: "Javascript asoslari | 5. Ma'lumot turlari", description: "Data Types.", videoUrl: "https://www.youtube.com/embed/mr8yY89SN5c", icon: "fab fa-js" },
        { id: "js_as_6", title: "Javascript asoslari | 6. let, const va var", description: "O'zgaruvchilar e'lon qilish.", videoUrl: "https://www.youtube.com/embed/9ORRqb1ahSQ", icon: "fab fa-js" },
        { id: "js_as_7", title: "Javascript asoslari | 7. Asosiy operatorlar", description: "Operatorlar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/yq_wbNtt4jw", icon: "fab fa-js" },
        { id: "js_as_8", title: "Javascript asoslari | 8. String", description: "Matnlar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/hxdYmh4tp9c", icon: "fab fa-js" },
        { id: "js_as_9", title: "Javascript asoslari | 9. Mantiqiy operatorlar", description: "Logical operators.", videoUrl: "https://www.youtube.com/embed/IryLl-sbQt0", icon: "fab fa-js" },
        { id: "js_as_10", title: "Javascript asoslari | 10. Turni (type) o'zgartirish", description: "Type conversion.", videoUrl: "https://www.youtube.com/embed/ygE5JB2DsFY", icon: "fab fa-js" },
        { id: "js_as_11", title: "Javascript asoslari | 11. Funksiya va uni e'lon qilish", description: "Funksiyalar.", videoUrl: "https://www.youtube.com/embed/uCYtOcs5BSY", icon: "fab fa-js" },
        { id: "js_as_12", title: "Javascript asoslari | 12. Function expression va arrow function", description: "Arrow function.", videoUrl: "https://www.youtube.com/embed/_p2ROVQA0wg", icon: "fab fa-js" },
        { id: "js_as_13", title: "Javascript asoslari | 13. Funksiyalar bo'yicha amaliyot", description: "Funksiyalar amaliyoti.", videoUrl: "https://www.youtube.com/embed/YTxAvmteSls", icon: "fab fa-js" },
        { id: "js_as_14", title: "Javascript asoslari | 14. Array", description: "Massivlar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/JWyTwyMfsBo", icon: "fab fa-js" },
        { id: "js_as_15", title: "Javascript asoslari | 15. Array methods", description: "Array methodlari.", videoUrl: "https://www.youtube.com/embed/e3M5ia21JFs", icon: "fab fa-js" },
        { id: "js_as_16", title: "Javascript asoslari | 16. Objects", description: "Obyektlar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/mKCqJ5AeZfU", icon: "fab fa-js" },
        { id: "js_as_17", title: "Javascript asoslari | 17. Object methods", description: "Object methodlari.", videoUrl: "https://www.youtube.com/embed/cAYg8trydWk", icon: "fab fa-js" },
        { id: "js_as_18", title: "Javascript asoslari | 18. if/else", description: "Shart operatorlari.", videoUrl: "https://www.youtube.com/embed/MVWjDj_OAEc", icon: "fab fa-js" },
        { id: "js_as_19", title: "Javascript asoslari | 19. switch", description: "Switch case.", videoUrl: "https://www.youtube.com/embed/2_p2Ytuc8rQ", icon: "fab fa-js" },
        { id: "js_as_20", title: "Javascript asoslari | 20. for", description: "For loop.", videoUrl: "https://www.youtube.com/embed/qdkDWCkcf6A", icon: "fab fa-js" },
        { id: "js_as_21", title: "Javascript asoslari | 21. while", description: "While loop.", videoUrl: "https://www.youtube.com/embed/wCC8K4Ye1ks", icon: "fab fa-js" },
        { id: "js_as_22", title: "Javascript asoslari | 22. Oqim boshqaruvi bo'yicha amaliyot", description: "Oqim boshqaruvi amaliyoti.", videoUrl: "https://www.youtube.com/embed/WFN0idrkMVU", icon: "fab fa-js" },
        { id: "js_as_23", title: "Javascript asoslari | 23. DOM", description: "DOM bilan ishlash.", videoUrl: "https://www.youtube.com/embed/ZH_RUUX1fc0", icon: "fab fa-js" },
        { id: "js_as_24", title: "Javascript asoslari | 24. Elementlarni tanlab olish", description: "Elementlarni tanlash.", videoUrl: "https://www.youtube.com/embed/l--90CmdU7A", icon: "fab fa-js" },
        { id: "js_as_25", title: "Javascript asoslari | 25. Elementlarni o’zgartirish", description: "Elementlarni o'zgartirish.", videoUrl: "https://www.youtube.com/embed/2mDoz7SlIgM", icon: "fab fa-js" },
        { id: "js_as_26", title: "Javascript asoslari | 26. Elementlarni qo’shish va o’chirish", description: "Elementlarni qo'shish va o'chirish.", videoUrl: "https://www.youtube.com/embed/a-WjtEmv8O0", icon: "fab fa-js" },
        { id: "js_as_27", title: "Javascript asoslari | 27. Hodisalar (events)", description: "Eventlar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/63ljVlWgCCQ", icon: "fab fa-js" },
        { id: "js_as_28", title: "Javascript asoslari | 28. Ko’p uchraydigan hodisalar", description: "Ko'p ishlatiladigan eventlar.", videoUrl: "https://www.youtube.com/embed/TvRI_H9Fe78", icon: "fab fa-js" },
        { id: "js_as_29", title: "Javascript asoslari | 29. DOM bo’yicha amaliyot", description: "DOM amaliyoti.", videoUrl: "https://www.youtube.com/embed/wtSHjxFguk8", icon: "fab fa-js" },
        { id: "js_as_30", title: "Javascript asoslari | 30. Kurs yakuni", description: "JavaScript asoslari kursini yakunlash.", videoUrl: "https://www.youtube.com/embed/eiQv-1wO4lY", icon: "fab fa-js" }
    ],
        // ===== JS TO'LIQ (29 ta) =====
    js_toliq: [
        { id: "js_t_1", title: "Javascript | 1. Kirish", description: "JavaScript to'liq kursga kirish.", videoUrl: "https://www.youtube.com/embed/gmVl8G4HoDE", icon: "fab fa-js" },
        { id: "js_t_2", title: "Javascript | 2. Javascript nima?", description: "JavaScript nima? Nima uchun kerak?", videoUrl: "https://www.youtube.com/embed/zzqv7AJFoBo", icon: "fab fa-js" },
        { id: "js_t_3", title: "Javascript | 3. Dasturlash muhiti", description: "Dasturlash muhitini sozlash.", videoUrl: "https://www.youtube.com/embed/5hgl3YEH1i0", icon: "fab fa-js" },
        { id: "js_t_4", title: "Javascript | 4. Javascript va HTML", description: "JavaScript va HTML integratsiyasi.", videoUrl: "https://www.youtube.com/embed/vrxG9a4Lh58", icon: "fab fa-js" },
        { id: "js_t_5", title: "Javascript | 5. 1-bo’lim bo’yicha amaliyot", description: "1-bo'lim amaliyoti.", videoUrl: "https://www.youtube.com/embed/mMSuFw0BxKM", icon: "fab fa-js" },
        { id: "js_t_6", title: "Javascript | 6. Qiymatlar va o’zgaruvchilar", description: "Qiymatlar va o'zgaruvchilar.", videoUrl: "https://www.youtube.com/embed/6rFGNwzTDbY", icon: "fab fa-js" },
        { id: "js_t_7", title: "Javascript | 7. Javascript sintaksisi", description: "JavaScript sintaksisi.", videoUrl: "https://www.youtube.com/embed/v_rajFWleZk", icon: "fab fa-js" },
        { id: "js_t_8", title: "Javascript | 8. let, const va var", description: "let, const va var farqlari.", videoUrl: "https://www.youtube.com/embed/ZJabcpg3iBs", icon: "fab fa-js" },
        { id: "js_t_9", title: "Javascript | 9. Javascriptdagi ma'lumot turlari", description: "Data Types.", videoUrl: "https://www.youtube.com/embed/JPS-Vr4pSTE", icon: "fab fa-js" },
        { id: "js_t_10", title: "Javascript | 10. Ma’lumot turini o’zgartirish va coercion", description: "Type conversion va coercion.", videoUrl: "https://www.youtube.com/embed/lnXmJtsknS8", icon: "fab fa-js" },
        { id: "js_t_11", title: "Javascript | 11. Asosiy operatorlar", description: "Operatorlar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/N_R8XaTYaCI", icon: "fab fa-js" },
        { id: "js_t_12", title: "Javascript | 12. Mantiqiy (logic) boolean", description: "Mantiqiy operatorlar.", videoUrl: "https://www.youtube.com/embed/8a0Vfn_guQw", icon: "fab fa-js" },
        { id: "js_t_13", title: "Javascript | 13. Operatorlarning ustuvorligi", description: "Operator precedence.", videoUrl: "https://www.youtube.com/embed/31jXvx8xmIE", icon: "fab fa-js" },
        { id: "js_t_14", title: "Javascript | 14. Shartli operatorlar va boshqaruv oqimi", description: "if/else va boshqaruv oqimi.", videoUrl: "https://www.youtube.com/embed/JmREbybex_8", icon: "fab fa-js" },
        { id: "js_t_15", title: "Javascript | 15. switch va ternary operator", description: "switch case va ternary operator.", videoUrl: "https://www.youtube.com/embed/UoR5VacfeAs", icon: "fab fa-js" },
        { id: "js_t_16", title: "Javascript | 16. for loop", description: "For loop.", videoUrl: "https://www.youtube.com/embed/6VZCMBHMCXI", icon: "fab fa-js" },
        { id: "js_t_17", title: "Javascript | 17. while va do...while", description: "while va do...while loop'lar.", videoUrl: "https://www.youtube.com/embed/41U3R5YDlzU", icon: "fab fa-js" },
        { id: "js_t_18", title: "Javascript | 18. Funksiya va uni e'lon qilish", description: "Funksiyalar.", videoUrl: "https://www.youtube.com/embed/vZfr5VsuAGo", icon: "fab fa-js" },
        { id: "js_t_19", title: "Javascript | 19. Function expression va arrow function", description: "Function expression va arrow function.", videoUrl: "https://www.youtube.com/embed/hq6t_bqAFUw", icon: "fab fa-js" },
        { id: "js_t_20", title: "Javascript | 20. Massivlarga (arrays) kirish", description: "Massivlar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/1JbgORxVPw4", icon: "fab fa-js" },
        { id: "js_t_21", title: "Javascript | 21. Massiv metodlari: slice, splice, filter va find", description: "Array methodlari.", videoUrl: "https://www.youtube.com/embed/h0anyDq7z-8", icon: "fab fa-js" },
        { id: "js_t_22", title: "Javascript | 22. Object asoslari", description: "Obyektlar bilan ishlash.", videoUrl: "https://www.youtube.com/embed/RENggiXzQss", icon: "fab fa-js" },
        { id: "js_t_23", title: "Javascript | 23. Array va Object destruction", description: "Destructuring assignment.", videoUrl: "https://www.youtube.com/embed/eRdH9twpbY8", icon: "fab fa-js" },
        { id: "js_t_24", title: "Javascript | 24. Spread va Rest operatorlari", description: "Spread va Rest operatorlari.", videoUrl: "https://www.youtube.com/embed/6UEn3zUTCUM", icon: "fab fa-js" },
        { id: "js_t_25", title: "Javascript | 25. Template literal", description: "Template literals.", videoUrl: "https://www.youtube.com/embed/jD87_EqDr6Q", icon: "fab fa-js" },
        { id: "js_t_26", title: "Javascript | 26. Google, ChatGPT va boshqa manbalar", description: "Qo'shimcha manbalar.", videoUrl: "https://www.youtube.com/embed/2kMmSm_S-GA", icon: "fab fa-js" },
        { id: "js_t_27", title: "Javascript | 27. 2-bo’lim uchun amaliyot", description: "2-bo'lim amaliyoti.", videoUrl: "https://www.youtube.com/embed/8NkzAUdTUvg", icon: "fab fa-js" },
        { id: "js_t_28", title: "Javascript | 28. Scope chain", description: "Scope chain.", videoUrl: "https://www.youtube.com/embed/90z0xnK6bEw", icon: "fab fa-js" },
        { id: "js_t_29", title: "Javascript | 29. Params va Arguments", description: "Function parameters va arguments.", videoUrl: "https://www.youtube.com/embed/J_ruuEoB7ac", icon: "fab fa-js" }
    ],
    react: [
        { id: "react_1", title: "React JS - 1-dars: Kirish", description: "React JS ga kirish. Komponentlar, JSX, state.", videoUrl: "https://www.youtube.com/embed/SY69hHJ3Mbo", icon: "fab fa-react" }
    ],

    // ===== TILLAR =====
     // ===== INGLIZ TILI (180 ta) - TO'LIQ =====
    ingliz_tili: [
        { id: "ing_1", title: "Alphabet | Kirish | Ingliz tilini 0 dan o'rganish", description: "Ingliz alifbosi va kirish darsi", videoUrl: "https://www.youtube.com/embed/d-fvgkbTED0", icon: "fas fa-language" },
        { id: "ing_2", title: "TO BE VERB | 1-dars | Ingliz tilini 0 dan o'rganish", description: "To be fe'li (am/is/are)", videoUrl: "https://www.youtube.com/embed/n-uTwzzVnsg", icon: "fas fa-language" },
        { id: "ing_3", title: "TO BE VERB | Question Forms | 2-dars", description: "To be fe'lining savol shakllari", videoUrl: "https://www.youtube.com/embed/0Gi1DknYo5A", icon: "fas fa-language" },
        { id: "ing_4", title: "Present Continuous Tense | 3-dars", description: "Hozirgi davom zamon (I am doing)", videoUrl: "https://www.youtube.com/embed/MsrT1z4EuOg", icon: "fas fa-language" },
        { id: "ing_5", title: "Present Continuous Questions | 4-dars", description: "Hozirgi davom zamon savollari", videoUrl: "https://www.youtube.com/embed/erJ1qmuZW6Q", icon: "fas fa-language" },
        { id: "ing_6", title: "Present Simple Tense | 5-dars", description: "Hozirgi oddiy zamon (I do)", videoUrl: "https://www.youtube.com/embed/IL_008MAgwQ", icon: "fas fa-language" },
        { id: "ing_7", title: "Present Simple Negative | 6-dars", description: "Hozirgi oddiy zamon inkori", videoUrl: "https://www.youtube.com/embed/EmWHDcJKLbE", icon: "fas fa-language" },
        { id: "ing_8", title: "Present Simple Questions | 7-dars", description: "Hozirgi oddiy zamon savollari", videoUrl: "https://www.youtube.com/embed/6icIxa75PcY", icon: "fas fa-language" },
        { id: "ing_9", title: "Present Simple and Present Continuous | 8-dars", description: "Present Simple va Continuous farqi", videoUrl: "https://www.youtube.com/embed/3_-U78SzHVI", icon: "fas fa-language" },
        { id: "ing_10", title: "I have got ... and I have ... | 9-dars", description: "Have got va have farqi", videoUrl: "https://www.youtube.com/embed/4-afuqA10t4", icon: "fas fa-language" },
        { id: "ing_11", title: "Past Simple | 10-dars", description: "O'tgan oddiy zamon", videoUrl: "https://www.youtube.com/embed/6A7n5RKFa2c", icon: "fas fa-language" },
        { id: "ing_12", title: "Past Simple 2 | 11-dars", description: "O'tgan zamon davomi", videoUrl: "https://www.youtube.com/embed/sY2b-mj76h8", icon: "fas fa-language" },
        { id: "ing_13", title: "Past Simple Negative and Questions | 12-dars", description: "O'tgan zamon inkor va savol", videoUrl: "https://www.youtube.com/embed/XfLqJNHSdZU", icon: "fas fa-language" },
        { id: "ing_14", title: "Past Continuous | 13-dars", description: "O'tgan davom zamon", videoUrl: "https://www.youtube.com/embed/t_7oBHw-k-o", icon: "fas fa-language" },
        { id: "ing_15", title: "Past Simple and Past Continuous | 14-dars", description: "Past Simple va Continuous farqi", videoUrl: "https://www.youtube.com/embed/0CBcD06Jk7U", icon: "fas fa-language" },
        { id: "ing_16", title: "Present Perfect | 15-dars", description: "Hozirgi tugallangan zamon", videoUrl: "https://www.youtube.com/embed/Ew9OR6q6GW8", icon: "fas fa-language" },
        { id: "ing_17", title: "Present Perfect | 16-dars", description: "Present Perfect davomi", videoUrl: "https://www.youtube.com/embed/54Xj_PcwlIY", icon: "fas fa-language" },
        { id: "ing_18", title: "Present Perfect | 17-dars", description: "Present Perfect qoidalari", videoUrl: "https://www.youtube.com/embed/xk6Nf-L1OYM", icon: "fas fa-language" },
        { id: "ing_19", title: "Present Perfect | 18-dars", description: "Present Perfect mustahkamlash", videoUrl: "https://www.youtube.com/embed/FJ8XZiOFn98", icon: "fas fa-language" },
        { id: "ing_20", title: "For Since Ago | 19-dars", description: "For, Since, Ago ishlatilishi", videoUrl: "https://www.youtube.com/embed/j1bsFkoflsY", icon: "fas fa-language" },
        { id: "ing_21", title: "Present Perfect va Past Simple | 20-dars", description: "Present Perfect va Past Simple farqi", videoUrl: "https://www.youtube.com/embed/f9chNIPYs18", icon: "fas fa-language" },
        { id: "ing_22", title: "Passive Voice | 21-dars", description: "Majhul nisbat", videoUrl: "https://www.youtube.com/embed/M2yBOEKH5AA", icon: "fas fa-language" },
        { id: "ing_23", title: "Passive Voice | 22-dars", description: "Majhul nisbat davomi", videoUrl: "https://www.youtube.com/embed/idPtxgnyYdo", icon: "fas fa-language" },
        { id: "ing_24", title: "Present Past Tenses | 23-dars", description: "Hozirgi va o'tgan zamonlar takrori", videoUrl: "https://www.youtube.com/embed/XaxovUN8rZI", icon: "fas fa-language" },
        { id: "ing_25", title: "Regular and Irregular Verbs | 24-dars", description: "To'g'ri va noto'g'ri fe'llar", videoUrl: "https://www.youtube.com/embed/YUiQNv3ihT4", icon: "fas fa-language" },
        { id: "ing_26", title: "I used to ... | 25-dars", description: "Used to structure", videoUrl: "https://www.youtube.com/embed/z_gZh4bqGwU", icon: "fas fa-language" },
        { id: "ing_27", title: "What are you doing tomorrow? | 26-dars", description: "Kelasi zamon ifodalari", videoUrl: "https://www.youtube.com/embed/_ZiJ7TkNQKI", icon: "fas fa-language" },
        { id: "ing_28", title: "I'm going to ... | 27-dars", description: "Going to structure", videoUrl: "https://www.youtube.com/embed/H1gZ_EWC2zA", icon: "fas fa-language" },
        { id: "ing_29", title: "Future Tenses | 28-dars", description: "Kelasi zamonlar", videoUrl: "https://www.youtube.com/embed/49MkAq6fdSA", icon: "fas fa-language" },
        { id: "ing_30", title: "Future tenses | 29-dars", description: "Kelasi zamonlar davomi", videoUrl: "https://www.youtube.com/embed/01WnNY0C-cg", icon: "fas fa-language" },
        { id: "ing_31", title: "Modal verbs | 30-dars", description: "Modal fe'llar (can, must, may)", videoUrl: "https://www.youtube.com/embed/Lta1sfBIXCY", icon: "fas fa-language" },
        { id: "ing_32", title: "Modal verbs | 31-dars", description: "Modal fe'llar davomi", videoUrl: "https://www.youtube.com/embed/lSakX0FIkgg", icon: "fas fa-language" },
        { id: "ing_33", title: "Modal verbs | 32-dars", description: "Modal fe'llar qoidalari", videoUrl: "https://www.youtube.com/embed/ppwXw2Dh-l0", icon: "fas fa-language" },
        { id: "ing_34", title: "Modal verbs | 33-dars", description: "Modal fe'llar mustahkamlash", videoUrl: "https://www.youtube.com/embed/0PjvlBq5S5o", icon: "fas fa-language" },
        { id: "ing_35", title: "I have to ... | 34-dars", description: "Have to structure", videoUrl: "https://www.youtube.com/embed/qgdclNoDQIs", icon: "fas fa-language" },
        { id: "ing_36", title: "Would you like ... ? | 35-dars", description: "Would like structure", videoUrl: "https://www.youtube.com/embed/YmwBmwFp4Qg", icon: "fas fa-language" },
        { id: "ing_37", title: "There is vs There are | 36-dars", description: "There is/are structure", videoUrl: "https://www.youtube.com/embed/8W-7SdxjfaM", icon: "fas fa-language" },
        { id: "ing_38", title: "There was vs There were | 37-dars", description: "O'tgan zamonda there was/were", videoUrl: "https://www.youtube.com/embed/rLCHWbLOIsA", icon: "fas fa-language" },
        { id: "ing_39", title: "It... | 38-dars", description: "It bilan boshlanuvchi gaplar", videoUrl: "https://www.youtube.com/embed/stCZZfcZhv4", icon: "fas fa-language" },
        { id: "ing_40", title: "I'm vs I do | 39-dars", description: "Present Continuous va Simple farqi", videoUrl: "https://www.youtube.com/embed/lvPq2yF1WQY", icon: "fas fa-language" },
        { id: "ing_41", title: "Question forms in tenses | 40-dars", description: "Zamonlarda savol shakllari", videoUrl: "https://www.youtube.com/embed/g4yMlH3QZmE", icon: "fas fa-language" },
        { id: "ing_42", title: "Too / either / Neither do / So am I | 41-dars", description: "Rozi bo'lish iboralari", videoUrl: "https://www.youtube.com/embed/EwTazaFX6LY", icon: "fas fa-language" },
        { id: "ing_43", title: "Haven't / Don't / Isn't | 42-dars", description: "Qisqartmalar va inkor shakllar", videoUrl: "https://www.youtube.com/embed/13Kz9f9sEhY", icon: "fas fa-language" },
        { id: "ing_44", title: "Have you ... ? / Do they ... ? | 43-dars", description: "Savol turlari", videoUrl: "https://www.youtube.com/embed/rsijLLBLRsU", icon: "fas fa-language" },
        { id: "ing_45", title: "Who say you vs Who did you see | 44-dars", description: "Savollarda who ishlatilishi", videoUrl: "https://www.youtube.com/embed/4mrLSvN_Qs4", icon: "fas fa-language" },
        { id: "ing_46", title: "What is it like? | 45-dars", description: "What is it like? structure", videoUrl: "https://www.youtube.com/embed/yBZTL6Kssck", icon: "fas fa-language" },
        { id: "ing_47", title: "What? Which? How? | 46-dars", description: "Savol so'zlari", videoUrl: "https://www.youtube.com/embed/PE7fkwAxH-Y", icon: "fas fa-language" },
        { id: "ing_48", title: "How long does it take? | 47-dars", description: "How long does it take? structure", videoUrl: "https://www.youtube.com/embed/ltNsnrk7774", icon: "fas fa-language" },
        { id: "ing_49", title: "Do you know where ... ? | 48-dars", description: "Bilvosita savollar", videoUrl: "https://www.youtube.com/embed/-ZRsTNWQYI4", icon: "fas fa-language" },
        { id: "ing_50", title: "She said that | 49-dars", description: "O'zlashtirma gap", videoUrl: "https://www.youtube.com/embed/Bf5vZP4ckyU", icon: "fas fa-language" },
        { id: "ing_51", title: "Work vs working | 50-dars", description: "Infinitive va gerund", videoUrl: "https://www.youtube.com/embed/f5RX9iNt-_Y", icon: "fas fa-language" },
        { id: "ing_52", title: "I want to do vs I enjoy doing | 51-dars", description: "Want to va enjoy doing farqi", videoUrl: "https://www.youtube.com/embed/KaZDD-rG-h8", icon: "fas fa-language" },
        { id: "ing_53", title: "I told you to ... | 52-dars", description: "Tell + to infinitive", videoUrl: "https://www.youtube.com/embed/eetqsi6CkZQ", icon: "fas fa-language" },
        { id: "ing_54", title: "I went to the shop to ... | 53-dars", description: "Maqsad infinitivi", videoUrl: "https://www.youtube.com/embed/rCPRlThNmOI", icon: "fas fa-language" },
        { id: "ing_55", title: "Go to / Go on / Go for | 54-dars", description: "Go bilan ishlatiladigan prepozitsiyalar", videoUrl: "https://www.youtube.com/embed/S0db9gFaGdQ", icon: "fas fa-language" },
        { id: "ing_56", title: "Get a letter / Get a job | 55-dars", description: "Get fe'li ma'nolari", videoUrl: "https://www.youtube.com/embed/y4TBbP2K9d4", icon: "fas fa-language" },
        { id: "ing_57", title: "Do vs Make | 56-dars", description: "Do va make farqi", videoUrl: "https://www.youtube.com/embed/bDf7xZyicxM", icon: "fas fa-language" },
        { id: "ing_58", title: "Have or Have got | 57-dars", description: "Have va have got farqi", videoUrl: "https://www.youtube.com/embed/oNW6JV8yMDs", icon: "fas fa-language" },
        { id: "ing_59", title: "Pronouns | 58-dars", description: "Olmoshlar (I, me, my, mine)", videoUrl: "https://www.youtube.com/embed/FLUwRWhGZcc", icon: "fas fa-language" },
        { id: "ing_60", title: "Pronouns | 59-dars", description: "Olmoshlar davomi", videoUrl: "https://www.youtube.com/embed/3OwiFP-eTmE", icon: "fas fa-language" },
        { id: "ing_61", title: "Whose is this? It's mine. | 60-dars", description: "Egalik olmoshlari", videoUrl: "https://www.youtube.com/embed/yRJmaCGmaDg", icon: "fas fa-language" },
        { id: "ing_62", title: "Pronouns Part 1 | 61-dars", description: "Olmoshlar 1-qism", videoUrl: "https://www.youtube.com/embed/khlpr-PjsCo", icon: "fas fa-language" },
        { id: "ing_63", title: "Pronouns Part 2 | 62-dars", description: "Olmoshlar 2-qism", videoUrl: "https://www.youtube.com/embed/w4e2YVU5vbk", icon: "fas fa-language" },
        { id: "ing_64", title: "-ning kelishik qo'shimchasi | 63-dars", description: "Apostrophe s ('s) ishlatilishi", videoUrl: "https://www.youtube.com/embed/FmFilejfH00", icon: "fas fa-language" },
        { id: "ing_65", title: "A and an articles | 64-dars", description: "A va an artikllari", videoUrl: "https://www.youtube.com/embed/9cO0taZ6zLA", icon: "fas fa-language" },
        { id: "ing_66", title: "Singular and Plural nouns | 65-dars", description: "Birlik va ko'plik otlar", videoUrl: "https://www.youtube.com/embed/8cEmTtO6mDE", icon: "fas fa-language" },
        { id: "ing_67", title: "Countable and Uncountable nouns | 66-dars", description: "Hisoblanadigan va hisoblanmaydigan otlar", videoUrl: "https://www.youtube.com/embed/q5rWCTq47iU", icon: "fas fa-language" },
        { id: "ing_68", title: "Countable and Uncountable nouns | 67-dars", description: "Hisoblanadigan otlar qoidalari", videoUrl: "https://www.youtube.com/embed/EVdjIIbRkrI", icon: "fas fa-language" },
        { id: "ing_69", title: "A vs The | Articles | 68-dars", description: "A va the artikllari farqi", videoUrl: "https://www.youtube.com/embed/49RNu3zbR5U", icon: "fas fa-language" },
        { id: "ing_70", title: "The article | 69-dars", description: "The artikli qoidalari", videoUrl: "https://www.youtube.com/embed/dOp6p--WgS4", icon: "fas fa-language" },
        { id: "ing_71", title: "Go to work vs Go home | 70-dars", description: "Prepozitsiyalar bilan ishlatiladigan iboralar", videoUrl: "https://www.youtube.com/embed/io7vw34DGio", icon: "fas fa-language" },
        { id: "ing_72", title: "When NOT to use 'the' | 71-dars", description: "The ishlatilmaydigan holatlar", videoUrl: "https://www.youtube.com/embed/rKJQv8Vquuc", icon: "fas fa-language" },
        { id: "ing_73", title: "Names of places | 72-dars", description: "Joy nomlari bilan artikl ishlatish", videoUrl: "https://www.youtube.com/embed/S_YCCGK-Zxc", icon: "fas fa-language" },
        { id: "ing_74", title: "That/This/Those/These | 73-dars", description: "Ko'rsatish olmoshlari", videoUrl: "https://www.youtube.com/embed/UY6oRh4cC_4", icon: "fas fa-language" },
        { id: "ing_75", title: "One vs Ones | 74-dars", description: "One va ones ishlatilishi", videoUrl: "https://www.youtube.com/embed/ddC4HqzPevA", icon: "fas fa-language" },
        { id: "ing_76", title: "Some vs Any | 75-dars", description: "Some va any farqi", videoUrl: "https://www.youtube.com/embed/RCC6J4wlw9Q", icon: "fas fa-language" },
        { id: "ing_77", title: "No + any / No / None | 76-dars", description: "No, any, none ishlatilishi", videoUrl: "https://www.youtube.com/embed/eA1grZkCozU", icon: "fas fa-language" },
        { id: "ing_78", title: "Not+anybody vs Nobody | 77-dars", description: "No va not...any farqi", videoUrl: "https://www.youtube.com/embed/Jza-8IOZsM8", icon: "fas fa-language" },
        { id: "ing_79", title: "Somebody/Anything/Nowhere | 78-dars", description: "No'no'li olmoshlar", videoUrl: "https://www.youtube.com/embed/Q8huffFVv70", icon: "fas fa-language" },
        { id: "ing_80", title: "Every vs All | 79-dars", description: "Every va all farqi", videoUrl: "https://www.youtube.com/embed/waJTRVrGtNM", icon: "fas fa-language" },
        { id: "ing_81", title: "All/Most/Some/Any | 80-dars", description: "Miqdor so'zlari", videoUrl: "https://www.youtube.com/embed/NAaBhYgOvzQ", icon: "fas fa-language" },
        { id: "ing_82", title: "Both / Either / Neither | 81-dars", description: "Both, either, neither ishlatilishi", videoUrl: "https://www.youtube.com/embed/0uU9VH2p67Y", icon: "fas fa-language" },
        { id: "ing_83", title: "A lot / Much / Many | 82-dars", description: "Miqdor so'zlari (much/many/a lot)", videoUrl: "https://www.youtube.com/embed/TloXXwIeSMo", icon: "fas fa-language" },
        { id: "ing_84", title: "A little vs A few | 83-dars", description: "A little va a few farqi", videoUrl: "https://www.youtube.com/embed/iFTrQy_3-O8", icon: "fas fa-language" },
        { id: "ing_85", title: "Adjectives | 84-dars", description: "Sifatlar", videoUrl: "https://www.youtube.com/embed/OaPMtoGixBs", icon: "fas fa-language" },
        { id: "ing_86", title: "Adverbs | 85-dars", description: "Ravishlar", videoUrl: "https://www.youtube.com/embed/rDdj4I2FSZg", icon: "fas fa-language" },
        { id: "ing_87", title: "Old vs Older | 86-dars", description: "Taqqoslash darajalari", videoUrl: "https://www.youtube.com/embed/pcjGsmbDc3o", icon: "fas fa-language" },
        { id: "ing_88", title: "Older / More expensive than... | 87-dars", description: "Qiyosiy daraja", videoUrl: "https://www.youtube.com/embed/p091YqwUMWY", icon: "fas fa-language" },
        { id: "ing_89", title: "Not as... as | 88-dars", description: "Not as...as structure", videoUrl: "https://www.youtube.com/embed/aHd3KbWPzoM", icon: "fas fa-language" },
        { id: "ing_90", title: "The oldest / The most expensive | 89-dars", description: "Orttirma daraja", videoUrl: "https://www.youtube.com/embed/XRqG17D0zVw", icon: "fas fa-language" },
        { id: "ing_91", title: "Enough | 90-dars", description: "Enough ishlatilishi", videoUrl: "https://www.youtube.com/embed/e0PSWp9uyY8", icon: "fas fa-language" },
        { id: "ing_92", title: "Too | 91-dars", description: "Too ishlatilishi", videoUrl: "https://www.youtube.com/embed/Z0Zqo-LfmSg", icon: "fas fa-language" },
        { id: "ing_93", title: "Word order 1 | 92-dars", description: "So'z tartibi 1-qism", videoUrl: "https://www.youtube.com/embed/hSlJmfz4hUw", icon: "fas fa-language" },
        { id: "ing_94", title: "Word order 2 | 93-dars", description: "So'z tartibi 2-qism", videoUrl: "https://www.youtube.com/embed/QaNWQkzDZyo", icon: "fas fa-language" },
        { id: "ing_95", title: "Still vs Yet | 94-dars", description: "Still va yet farqi", videoUrl: "https://www.youtube.com/embed/7aG3-5hKaDY", icon: "fas fa-language" },
        { id: "ing_96", title: "Give me.. / Give it to... | 95-dars", description: "To'ldiruvchi olmoshlari", videoUrl: "https://www.youtube.com/embed/yJ4YCzrfSVE", icon: "fas fa-language" },
        { id: "ing_97", title: "At / On / In | 96-dars", description: "Vaqt prepozitsiyalari", videoUrl: "https://www.youtube.com/embed/UR-5WGOz6BQ", icon: "fas fa-language" },
        { id: "ing_98", title: "From... to, Until, Since, For | 97-dars", description: "Vaqt prepozitsiyalari davomi", videoUrl: "https://www.youtube.com/embed/lwpu0ZAVQBg", icon: "fas fa-language" },
        { id: "ing_99", title: "Before, After, During, While | 98-dars", description: "Vaqt bog'lovchilari", videoUrl: "https://www.youtube.com/embed/DPof4n7-yjo", icon: "fas fa-language" },
        { id: "ing_100", title: "In / At (Places) | 99-dars", description: "Joy prepozitsiyalari", videoUrl: "https://www.youtube.com/embed/-kRhiZzOuiA", icon: "fas fa-language" },
        { id: "ing_101", title: "In / At / On (places 2) | 100-dars", description: "Joy prepozitsiyalari 2-qism", videoUrl: "https://www.youtube.com/embed/v6PALjmaoAs", icon: "fas fa-language" },
        { id: "ing_102", title: "In / At / On (places 3) | 101-dars", description: "Joy prepozitsiyalari 3-qism", videoUrl: "https://www.youtube.com/embed/aZ1WmtRpaIE", icon: "fas fa-language" },
        { id: "ing_103", title: "On / Under / Behind | 102-dars", description: "Asosiy joy prepozitsiyalari", videoUrl: "https://www.youtube.com/embed/Usq-rFq3dIc", icon: "fas fa-language" },
        { id: "ing_104", title: "Up / Over / Through | 103-dars", description: "Harakat prepozitsiyalari", videoUrl: "https://www.youtube.com/embed/99cBricTWWU", icon: "fas fa-language" },
        { id: "ing_105", title: "At / by / With / Without/ About | 104-dars", description: "Turli prepozitsiyalar", videoUrl: "https://www.youtube.com/embed/XEvJ15yfmNQ", icon: "fas fa-language" },
        { id: "ing_106", title: "Afraid of... / On holiday | 105-dars", description: "So'z+prepozitsiya birikmalari", videoUrl: "https://www.youtube.com/embed/sg9YZN4diuQ", icon: "fas fa-language" },
        { id: "ing_107", title: "Look at / Listen to | 106-dars", description: "Fe'l+prepozitsiya birikmalari", videoUrl: "https://www.youtube.com/embed/yXGGPULdSTs", icon: "fas fa-language" },
        { id: "ing_108", title: "Go in / Fall off / Run away | 107-dars", description: "Phrasal verbs 1-qism", videoUrl: "https://www.youtube.com/embed/aNkPNabL2tc", icon: "fas fa-language" },
        { id: "ing_109", title: "Put on your shoes | 108-dars", description: "Phrasal verbs 2-qism", videoUrl: "https://www.youtube.com/embed/Y2gOg5fQDO0", icon: "fas fa-language" },
        { id: "ing_110", title: "And / But / Or / So / Because | 109-dars", description: "Bog'lovchilar", videoUrl: "https://www.youtube.com/embed/segCafsJnYk", icon: "fas fa-language" },
        { id: "ing_111", title: "When? | 110-dars", description: "When bog'lovchisi", videoUrl: "https://www.youtube.com/embed/q9ZNXPvEeWQ", icon: "fas fa-language" },
        { id: "ing_112", title: "If we go ... If you see ... | 111-dars", description: "If bog'lovchisi", videoUrl: "https://www.youtube.com/embed/JnIVizF3eys", icon: "fas fa-language" },
        { id: "ing_113", title: "If I had... If we went... | 112-dars", description: "If shartli gaplar", videoUrl: "https://www.youtube.com/embed/dX5opXNxAvw", icon: "fas fa-language" },
        { id: "ing_114", title: "A person who ... a thing that/which | 113-dars", description: "Relative clauses (who/which)", videoUrl: "https://www.youtube.com/embed/PUSsEM3mJ-E", icon: "fas fa-language" },
        { id: "ing_115", title: "The people we met | 114-dars", description: "Relative clauses davomi", videoUrl: "https://www.youtube.com/embed/8yN2qK3OnRo", icon: "fas fa-language" },
        { id: "ing_116", title: "Can/could and (be) able to | 115-dars", description: "Modal fe'llar (can, could, be able to)", videoUrl: "https://www.youtube.com/embed/YpE9rBTHZgY", icon: "fas fa-language" },
        { id: "ing_117", title: "Could (do) and could have (done) | 116-dars", description: "Could va could have farqi", videoUrl: "https://www.youtube.com/embed/TojrfsZOWwc", icon: "fas fa-language" },
        { id: "ing_118", title: "Must and can't | 117-dars", description: "Must va can't farqi", videoUrl: "https://www.youtube.com/embed/NI_wuZLkmB0", icon: "fas fa-language" },
        { id: "ing_119", title: "May and might | 118-dars", description: "May va might farqi", videoUrl: "https://www.youtube.com/embed/q_EQ4WE3g5U", icon: "fas fa-language" },
        { id: "ing_120", title: "May and might 2 | 119-dars", description: "May va might davomi", videoUrl: "https://www.youtube.com/embed/FTz5KFJi51E", icon: "fas fa-language" },
        { id: "ing_121", title: "Should 2 | 120-dars", description: "Should modal fe'li", videoUrl: "https://www.youtube.com/embed/Dz4EkJf1Us4", icon: "fas fa-language" },
        { id: "ing_122", title: "I'd better... /It's time... | 121-dars", description: "Had better va It's time structures", videoUrl: "https://www.youtube.com/embed/BdMZOoGRzxU", icon: "fas fa-language" },
        { id: "ing_123", title: "Would | 122-dars", description: "Would modal fe'li", videoUrl: "https://www.youtube.com/embed/WffwtWnqtd8", icon: "fas fa-language" },
        { id: "ing_124", title: "If I knew...I wish I knew... | 123-dars", description: "Wish structure", videoUrl: "https://www.youtube.com/embed/NjhZy5GKybQ", icon: "fas fa-language" },
        { id: "ing_125", title: "Reported speech (He said that...) | 124-dars", description: "O'zlashtirma gap", videoUrl: "https://www.youtube.com/embed/YN-vKQYgmIk", icon: "fas fa-language" },
        { id: "ing_126", title: "Verb + -ing (enjoy doing/ stop doing etc.) | 125-dars", description: "Gerundiy (verb+ing)", videoUrl: "https://www.youtube.com/embed/JxYq0JpDk4c", icon: "fas fa-language" },
        { id: "ing_127", title: "Verb+ to... ( decide to/ forget to.... etc) | 126-dars", description: "Infinitive (to+verb)", videoUrl: "https://www.youtube.com/embed/aThY2NGBHcw", icon: "fas fa-language" },
        { id: "ing_128", title: "Verb + -ing or to .... (remember, regret etc.) | 127-dars", description: "Gerundiy va infinitive farqi", videoUrl: "https://www.youtube.com/embed/msfBeaYE_LE", icon: "fas fa-language" },
        { id: "ing_129", title: "Verb + -ing or to ... 2 (try, need, help) | 128-dars", description: "Gerundiy va infinitive 2-qism", videoUrl: "https://www.youtube.com/embed/b9SEnCBHrGo", icon: "fas fa-language" },
        { id: "ing_130", title: "Prefer and would rather | 129-dars", description: "Prefer va would rather farqi", videoUrl: "https://www.youtube.com/embed/8ULeBXTkw3I", icon: "fas fa-language" },
        { id: "ing_131", title: "To..., for.... and so that... | 130-dars", description: "Maqsad ifodalari", videoUrl: "https://www.youtube.com/embed/vp48M6h0g9s", icon: "fas fa-language" },
        { id: "ing_132", title: "Adjective + to... | 131-dars", description: "Sifat+infinitive structure", videoUrl: "https://www.youtube.com/embed/rglDufQLNxE", icon: "fas fa-language" },
        { id: "ing_133", title: "Countable and uncountable | 132-dars", description: "Hisoblanadigan va hisoblanmaydigan otlar takrori", videoUrl: "https://www.youtube.com/embed/v6LAtd2KhDM", icon: "fas fa-language" },
        { id: "ing_134", title: "Countable nouns with a/an and some | 133-dars", description: "Hisoblanadigan otlar bilan a/an/some", videoUrl: "https://www.youtube.com/embed/9-HOqg2Wz9Q", icon: "fas fa-language" },
        { id: "ing_135", title: "Singular and plural | 134-dars", description: "Birlik va ko'plik shakllari", videoUrl: "https://www.youtube.com/embed/a1Quh8RjbJ8", icon: "fas fa-language" },
        { id: "ing_136", title: "Noun+noun ( a bus driver/ a headache) | 135-dars", description: "Ot+ot birikmalari", videoUrl: "https://www.youtube.com/embed/EF8DczmilQ0", icon: "fas fa-language" },
        { id: "ing_137", title: "'s (your sister' name) and of ... | 136-dars", description: "Egalik forması", videoUrl: "https://www.youtube.com/embed/1rtCKAInRc4", icon: "fas fa-language" },
        { id: "ing_138", title: "Each and every | 137-dars", description: "Each va every farqi", videoUrl: "https://www.youtube.com/embed/QHgzibEvcC4", icon: "fas fa-language" },
        { id: "ing_139", title: "Relative clauses: whose/whom/where | 138-dars", description: "Relative clauses (whose/whom/where)", videoUrl: "https://www.youtube.com/embed/yMsPH6t72_A", icon: "fas fa-language" },
        { id: "ing_140", title: "Adjectives and Adverbs ( Quick/ Quickly ) | 139-dars", description: "Sifat va ravishlar farqi", videoUrl: "https://www.youtube.com/embed/ZUpKo1TP_dM", icon: "fas fa-language" },
        { id: "ing_141", title: "Adjectives and Adverbs - 2 (Well, fast, late, hard/hardly)| 140-dars", description: "Sifat va ravishlar istisnolari", videoUrl: "https://www.youtube.com/embed/RtO2fqB71mo", icon: "fas fa-language" },
        { id: "ing_142", title: "Enough and too | 141-dars", description: "Enough va too farqi", videoUrl: "https://www.youtube.com/embed/l96n0fgPZUQ", icon: "fas fa-language" },
        { id: "ing_143", title: "Quite, pretty, rather and fairly | 142-dars", description: "Daraja ravishlari", videoUrl: "https://www.youtube.com/embed/JordGEIa4ps", icon: "fas fa-language" },
        { id: "ing_144", title: "Comparative 1 (cheaper, more expensive etc.) | 143-dars", description: "Qiyosiy daraja", videoUrl: "https://www.youtube.com/embed/XTLcstoeESo", icon: "fas fa-language" },
        { id: "ing_145", title: "Comparative - 2 (much better/ any better etc.) | 144-dars", description: "Qiyosiy daraja kuchaytirgichlari", videoUrl: "https://www.youtube.com/embed/0B-8mzuELvo", icon: "fas fa-language" },
        { id: "ing_146", title: "Superlative (the longest/ the most enjoyable etc.) | 145-dars", description: "Orttirma daraja", videoUrl: "https://www.youtube.com/embed/W5fCq_8JZP8", icon: "fas fa-language" },
        { id: "ing_147", title: "Although, though, even though, in spite of, despite | 146-dars", description: "Zidlov bog'lovchilari", videoUrl: "https://www.youtube.com/embed/l1p-bvf947I", icon: "fas fa-language" },
        { id: "ing_148", title: "Even | 147-dars", description: "Even ishlatilishi", videoUrl: "https://www.youtube.com/embed/10vS1YQDqfo", icon: "fas fa-language" },
        { id: "ing_149", title: "Still, any, more, yet, already | 148-dars", description: "Yet, already, still so'zlari", videoUrl: "https://www.youtube.com/embed/VNWi-zoYMpY", icon: "fas fa-language" },
        { id: "ing_150", title: "Word order 1: verb + object; Place and time | 149-dars", description: "So'z tartibi", videoUrl: "https://www.youtube.com/embed/kmIxDSdZ2zE", icon: "fas fa-language" },
        { id: "ing_151", title: "As ( As I walked..../ As I was.... Etc.) | 150-dars", description: "As bog'lovchisi", videoUrl: "https://www.youtube.com/embed/4UcdZK-1XFU", icon: "fas fa-language" },
        { id: "ing_152", title: "Like and as | 151-dars", description: "Like va as farqi", videoUrl: "https://www.youtube.com/embed/p45HSQtEe_8", icon: "fas fa-language" },
        { id: "ing_153", title: "Like, as, if | 152-dars", description: "Like, as, if ishlatilishi", videoUrl: "https://www.youtube.com/embed/CGvZJnEWhyk", icon: "fas fa-language" },
        { id: "ing_154", title: "At, on, in (time) | 153-dars", description: "Vaqt prepozitsiyalari takrori", videoUrl: "https://www.youtube.com/embed/nYR17Dywfto", icon: "fas fa-language" },
        { id: "ing_155", title: "Present Simple and Present Continuous | 154-dars", description: "Present tenses takrori", videoUrl: "https://www.youtube.com/embed/QvFzn0cbVI0", icon: "fas fa-language" },
        { id: "ing_156", title: "Past Simple and Present Perfect | 155-dars", description: "Past Simple va Present Perfect takrori", videoUrl: "https://www.youtube.com/embed/Q9Ao1kSvn14", icon: "fas fa-language" },
        { id: "ing_157", title: "Past Simple and Past Continuous | 156-dars", description: "Past tenses takrori", videoUrl: "https://www.youtube.com/embed/KZulK_n_qXg", icon: "fas fa-language" },
        { id: "ing_158", title: "Past Perfect and Past Simple | 157-dars", description: "Past Perfect va Past Simple farqi", videoUrl: "https://www.youtube.com/embed/c-1kgDeUXgk", icon: "fas fa-language" },
        { id: "ing_159", title: "Present Perfect Continuous and Present Perfect | 158-dars", description: "Present Perfect Continuous", videoUrl: "https://www.youtube.com/embed/Q0N0os25TTo", icon: "fas fa-language" },
        { id: "ing_160", title: "Present Perfect Continuous, Past Perfect, Past Continuous | 159-dars", description: "Murakkab zamonlar", videoUrl: "https://www.youtube.com/embed/YWc8xZ57cn4", icon: "fas fa-language" },
        { id: "ing_161", title: "Phrasal verbs | 160-dars", description: "Phrasal verbs takrori", videoUrl: "https://www.youtube.com/embed/379UO6V8niE", icon: "fas fa-language" },
        { id: "ing_162", title: "Will and be going to | 161-dars", description: "Kelasi zamon (will vs going to)", videoUrl: "https://www.youtube.com/embed/lRr_M2LNgEg", icon: "fas fa-language" },
        { id: "ing_163", title: "Present Simple and Present Continuous for the future | 162-dars", description: "Kelasi zamon uchun Present tenses", videoUrl: "https://www.youtube.com/embed/GXGN0SQ4Yac", icon: "fas fa-language" },
        { id: "ing_164", title: "Future Continuous and Future Perfect(Continuous) | 163-dars", description: "Future Continuous va Future Perfect", videoUrl: "https://www.youtube.com/embed/o86r62SMHRk", icon: "fas fa-language" },
        { id: "ing_165", title: "be to + infinitive, be about to + infinitive | 164-dars", description: "Be to va be about to structures", videoUrl: "https://www.youtube.com/embed/4pY2N7Vom0I", icon: "fas fa-language" },
        { id: "ing_166", title: "Other ways of talking about future | 165-dars", description: "Kelasi zamon ifodalashning boshqa usullari", videoUrl: "https://www.youtube.com/embed/dawypOhrntw", icon: "fas fa-language" },
        { id: "ing_167", title: "Linking verbs: be, appear, seem, become, get ect. | 166-dars", description: "Linking fe'llar", videoUrl: "https://www.youtube.com/embed/hECMOA9MrPQ", icon: "fas fa-language" },
        { id: "ing_168", title: "Negative questions and echo questions | 167-dars", description: "Inkor va echo savollar", videoUrl: "https://www.youtube.com/embed/e5QoUkht5dY", icon: "fas fa-language" },
        { id: "ing_169", title: "Verbs, objects and complements | 168-dars", description: "Fe'llar, to'ldiruvchilar va to'ldiruvchi gaplar", videoUrl: "https://www.youtube.com/embed/KyBY-xfKcJI", icon: "fas fa-language" },
        { id: "ing_170", title: "Agreement between subject and verb | 169-dars", description: "Ega va kesim moslashuvi", videoUrl: "https://www.youtube.com/embed/WMWk898B32U", icon: "fas fa-language" },
        { id: "ing_171", title: "Agreement between subject and verb(part 2) | 170-dars", description: "Ega-kesim moslashuvi 2-qism", videoUrl: "https://www.youtube.com/embed/-yDaJJC-HbI", icon: "fas fa-language" },
        { id: "ing_172", title: "Adding information to noun phrases | 171-dars", description: "Ot iboralariga ma'lumot qo'shish", videoUrl: "https://www.youtube.com/embed/qj8IcIVqPAE", icon: "fas fa-language" },
        { id: "ing_173", title: "Do so; such | 172-dars", description: "Do so va such ishlatilishi", videoUrl: "https://www.youtube.com/embed/Q8FCvwMxv0c", icon: "fas fa-language" },
        { id: "ing_174", title: "Gradable and non-gradable adjectives | 173-dars", description: "Gradable va non-gradable sifatlar", videoUrl: "https://www.youtube.com/embed/KjANiBdOFr4", icon: "fas fa-language" },
        { id: "ing_175", title: "Participle adjectives and compound adjectives | 174-dars", description: "Participle va qo'shma sifatlar", videoUrl: "https://www.youtube.com/embed/w-R2USlfrTo", icon: "fas fa-language" },
        { id: "ing_176", title: "Adjectives and Adverbs | 175-dars", description: "Sifat va ravishlar takrori", videoUrl: "https://www.youtube.com/embed/LKGgChkZEXY", icon: "fas fa-language" },
        { id: "ing_177", title: "Samalyotda bilishingiz SHART bo'lgan iboralar | 176-dars", description: "Aeroport va samolyotda ishlatiladigan iboralar", videoUrl: "https://www.youtube.com/embed/TerImowj71Q", icon: "fas fa-language" },
        { id: "ing_178", title: "Intervyuda bilishingiz SHART bo'lgan iboralar | 177-dars", description: "Intervyuda ishlatiladigan iboralar", videoUrl: "https://www.youtube.com/embed/kuo1J8c86Ps", icon: "fas fa-language" },
        { id: "ing_179", title: "Adashib qolmaslik uchun bilish SHART bo'lgan iboralar | 178-dars", description: "Yo'nalish so'rash iboralari", videoUrl: "https://www.youtube.com/embed/QnrhsiBHaVM", icon: "fas fa-language" },
        { id: "ing_180", title: "Ingliz tilida maslahat yoki tavsiya berish | 179-dars", description: "Maslahat va tavsiya berish iboralari", videoUrl: "https://www.youtube.com/embed/Mw3TsC50Fnk", icon: "fas fa-language" }
    ],
    // ===== NEMIS TILI (71 ta) - TO'LIQ =====
    nemis_tili: [
        { id: "nem_1", title: "Nemis tili alifbosi | 1-dars | Nemis tilini 0 dan o'rganish", description: "Nemis alifbosi va harflar talaffuzi", videoUrl: "https://www.youtube.com/embed/oGY1i_fWQMY", icon: "fas fa-language" },
        { id: "nem_2", title: "Sein yordamchi fe'li | 2-dars | Nemis tilini 0 dan o'rganish", description: "Sein fe'lining tuslanishi va qo'llanilishi", videoUrl: "https://www.youtube.com/embed/vwExght5bRY", icon: "fas fa-language" },
        { id: "nem_3", title: "Haben yordamchi fe'li | 3-dars | Nemis tilini 0 dan o'rganish", description: "Haben fe'lining tuslanishi va qo'llanilishi", videoUrl: "https://www.youtube.com/embed/q1cVuqEXquU", icon: "fas fa-language" },
        { id: "nem_4", title: "Darak gap | 4-dars | Nemis tilini 0 dan o'rganish", description: "Darak gaplarning tuzilishi", videoUrl: "https://www.youtube.com/embed/M_EmR2yfdko", icon: "fas fa-language" },
        { id: "nem_5", title: "Hozirgi zamon fe'li (Präsens) | 5-dars", description: "Präsens zamoni va fe'llarning tuslanishi", videoUrl: "https://www.youtube.com/embed/hG1KPr7io10", icon: "fas fa-language" },
        { id: "nem_6", title: "O'zim haqimda (Sich vorstellen) | 6-dars", description: "O'zini tanishtirish iboralari", videoUrl: "https://www.youtube.com/embed/Q5aIvn7c_90", icon: "fas fa-language" },
        { id: "nem_7", title: "So'roq gaplar | 7-dars | Nemis tilini 0 dan o'rganish", description: "So'roq gaplarning tuzilishi", videoUrl: "https://www.youtube.com/embed/pRSCsy0repw", icon: "fas fa-language" },
        { id: "nem_8", title: "Sonlar | 8-dars | Nemis tilini 0 dan o'rganish", description: "Nemis tilida sonlar (0-100)", videoUrl: "https://www.youtube.com/embed/-7a-Uu4_voE", icon: "fas fa-language" },
        { id: "nem_9", title: "Artikllar (Noaniq artikl) | 9-dars", description: "Noaniq artikl (ein, eine)", videoUrl: "https://www.youtube.com/embed/fikkIhoOTso", icon: "fas fa-language" },
        { id: "nem_10", title: "Artikllar (Aniq artikl) | 10-dars", description: "Aniq artikl (der, die, das)", videoUrl: "https://www.youtube.com/embed/1ufKpMnlF94", icon: "fas fa-language" },
        { id: "nem_11", title: "Artiklning qo'llanmaslik holatlari | 11-dars", description: "Artiklsiz ishlatiladigan holatlar", videoUrl: "https://www.youtube.com/embed/nL0sXnf-owg", icon: "fas fa-language" },
        { id: "nem_12", title: "Egalik olmoshlari | 12-dars | Nemis tilini 0 dan o'rganish", description: "Egalik olmoshlari (mein, dein, sein...)", videoUrl: "https://www.youtube.com/embed/_AxCpK_NETw", icon: "fas fa-language" },
        { id: "nem_13", title: "Modal Fe'llar | 13-dars | Nemis tilini 0 dan o'rganish", description: "Modal fe'llar (können, müssen, dürfen...)", videoUrl: "https://www.youtube.com/embed/9n63O5MoDC0", icon: "fas fa-language" },
        { id: "nem_14", title: "Ajraladigan va old qo'shimchali fe'llar | 14-dars", description: "Trennbare Verben", videoUrl: "https://www.youtube.com/embed/C7S2T_KkFHs", icon: "fas fa-language" },
        { id: "nem_15", title: "Ajralmaydigan old qo'shimchali fe'llar | 15-dars", description: "Untrennbare Verben", videoUrl: "https://www.youtube.com/embed/TdWVnRlfmzQ", icon: "fas fa-language" },
        { id: "nem_16", title: "O'zlik Fe'llari | 16-dars | Nemis tilini 0 dan o'rganish", description: "Reflexive Verben", videoUrl: "https://www.youtube.com/embed/4rBBGtNH9XY", icon: "fas fa-language" },
        { id: "nem_17", title: "Buyruq mayli | 17-dars | Nemis tilini 0 dan o'rganish", description: "Imperativ (Buyruq shakli)", videoUrl: "https://www.youtube.com/embed/LISE2jQijqw", icon: "fas fa-language" },
        { id: "nem_18", title: "Nicht/kein inkor so'zlarining qo'llanishi | 18-dars", description: "Inkor so'zlari", videoUrl: "https://www.youtube.com/embed/2GW96PYVDkI", icon: "fas fa-language" },
        { id: "nem_19", title: "Man shaxsi. Noaniq olmoshi | 19-dars", description: "Noaniq olmosh 'man'", videoUrl: "https://www.youtube.com/embed/PVMbixcg4YU", icon: "fas fa-language" },
        { id: "nem_20", title: "Es shaxssiz olmoshi | 20-dars", description: "Shaxssiz olmosh 'es'", videoUrl: "https://www.youtube.com/embed/0q3HpZ6hgF0", icon: "fas fa-language" },
        { id: "nem_21", title: "Otlarda ko'plik yasalishining 1-2-turlari | 21-dars", description: "Ko'plik yasash qoidalari 1-2", videoUrl: "https://www.youtube.com/embed/ko5EoC2Gap8", icon: "fas fa-language" },
        { id: "nem_22", title: "Otlarda ko'plik yasalishining 3-4-turlari | 22-dars", description: "Ko'plik yasash qoidalari 3-4", videoUrl: "https://www.youtube.com/embed/0Ro5DtQ3u2Q", icon: "fas fa-language" },
        { id: "nem_23", title: "Ko'plik yasalishining maxsus hollari | 23-dars", description: "Ko'plik yasash istisnolari", videoUrl: "https://www.youtube.com/embed/ARylrtB6i4k", icon: "fas fa-language" },
        { id: "nem_24", title: "Sifatlarning yasalishi | 24-dars", description: "Sifat yasash usullari", videoUrl: "https://www.youtube.com/embed/gQvp2VMeWkQ", icon: "fas fa-language" },
        { id: "nem_25", title: "Otlarning kuchli turlanishi | 25-dars", description: "Kuchli otlar turlanishi", videoUrl: "https://www.youtube.com/embed/dTIQ6SAX3mU", icon: "fas fa-language" },
        { id: "nem_26", title: "Otlarning kuchsiz turlanishi | 26-dars", description: "Kuchsiz otlar turlanishi", videoUrl: "https://www.youtube.com/embed/OPYDfw8gcT0", icon: "fas fa-language" },
        { id: "nem_27", title: "Otlarning jenskiy turlanishi | 27-dars", description: "Ayollar jinsidagi otlar turlanishi", videoUrl: "https://www.youtube.com/embed/IG6Vll6cmJU", icon: "fas fa-language" },
        { id: "nem_28", title: "Otlarning maxsus turlanishi | 28-dars", description: "Maxsus turlanish otlari", videoUrl: "https://www.youtube.com/embed/tfE9xk_KJ9k", icon: "fas fa-language" },
        { id: "nem_29", title: "Otlarning ko’plikda turlanishi | 29-dars", description: "Ko'plikda otlar turlanishi", videoUrl: "https://www.youtube.com/embed/-iTiTtkf2wg", icon: "fas fa-language" },
        { id: "nem_30", title: "Atoqli otlarning turlanishi | 30-dars", description: "Atoqli otlar turlanishi", videoUrl: "https://www.youtube.com/embed/xTNrqe6i_LY", icon: "fas fa-language" },
        { id: "nem_31", title: "Qo’shma otlar | 31-dars | Nemis tilini 0 dan o'rganish", description: "Qo'shma so'zlar", videoUrl: "https://www.youtube.com/embed/dAwVlg6W6ZM", icon: "fas fa-language" },
        { id: "nem_32", title: "Sifatlarning turlanishi | 32-dars", description: "Sifat turlanishi", videoUrl: "https://www.youtube.com/embed/5A-NbxMPyuU", icon: "fas fa-language" },
        { id: "nem_33", title: "Sifatlarning kuchli turlanishi | 33-dars", description: "Kuchli sifat turlanishi", videoUrl: "https://www.youtube.com/embed/T94srb5r-I0", icon: "fas fa-language" },
        { id: "nem_34", title: "Sifatlarning aralash turlanishi | 34-dars", description: "Aralash sifat turlanishi", videoUrl: "https://www.youtube.com/embed/EQebvswI6Ks", icon: "fas fa-language" },
        { id: "nem_35", title: "Vaqt birliklari | 35-dars | Nemis tilini 0 dan o'rganish", description: "Vaqt ifodalari", videoUrl: "https://www.youtube.com/embed/VSUs71Obrr0", icon: "fas fa-language" },
        { id: "nem_36", title: "Gumon olmoshi | 36-dars | Nemis tilini 0 dan o'rganish", description: "Gumon olmoshlari", videoUrl: "https://www.youtube.com/embed/m0GUclGOEjU", icon: "fas fa-language" },
        { id: "nem_37", title: "Dativ kelishigi predloglari | 37-dars", description: "Dativ bilan keladigan predloglar", videoUrl: "https://www.youtube.com/embed/CM6x0YVtqpU", icon: "fas fa-language" },
        { id: "nem_38", title: "Akkuzativ kelishigi predloglari | 38-dars", description: "Akkuzativ bilan keladigan predloglar", videoUrl: "https://www.youtube.com/embed/Tto-HInm-wk", icon: "fas fa-language" },
        { id: "nem_39", title: "Dativ/Akkuzativ kelishigi predloglari | 39-dars", description: "Ikkala kelishik bilan keladigan predloglar", videoUrl: "https://www.youtube.com/embed/A8IFPTj3KGE", icon: "fas fa-language" },
        { id: "nem_40", title: "Genitiv kelishigi predloglari | 40-dars", description: "Genitiv bilan keladigan predloglar", videoUrl: "https://www.youtube.com/embed/DMgRmTned9Y", icon: "fas fa-language" },
        { id: "nem_41", title: "Predloglarning artikllar bilan birikishi | 41-dars", description: "Predlog+artikl qo'shilmalari", videoUrl: "https://www.youtube.com/embed/R88r5-vR0ik", icon: "fas fa-language" },
        { id: "nem_42", title: "Sifat darajalari | 42-dars | Nemis tilini 0 dan o'rganish", description: "Taqqoslash darajalari", videoUrl: "https://www.youtube.com/embed/u2DwxnmkykM", icon: "fas fa-language" },
        { id: "nem_43", title: "Turlanmaydigan sifatlar | 43-dars", description: "Turlanmaydigan sifatlar", videoUrl: "https://www.youtube.com/embed/FVM48PQhi5k", icon: "fas fa-language" },
        { id: "nem_44", title: "Imperfektning yasalishi | 44-dars", description: "O'tgan zamon (Präteritum)", videoUrl: "https://www.youtube.com/embed/fbqYhS1MTo0", icon: "fas fa-language" },
        { id: "nem_45", title: "Nisbiy olmoshi | 45-dars | Nemis tilini 0 dan o'rganish", description: "Nisbiy olmoshlar", videoUrl: "https://www.youtube.com/embed/RLICiuZ_Jmo", icon: "fas fa-language" },
        { id: "nem_46", title: "Bo'lishsizlik olmoshi | 46-dars", description: "Inkor olmoshlari", videoUrl: "https://www.youtube.com/embed/NofMRTz2FHM", icon: "fas fa-language" },
        { id: "nem_47", title: "Perfektning yasalishi | 47-dars", description: "Perfekt zamon yasalishi", videoUrl: "https://www.youtube.com/embed/1I4UunqRZZY", icon: "fas fa-language" },
        { id: "nem_48", title: "Bog'lovchilar (teng bog'lovchilar) | 48-dars", description: "Teng bog'lovchilar", videoUrl: "https://www.youtube.com/embed/xUn_-BjRYAY", icon: "fas fa-language" },
        { id: "nem_49", title: "Bog'lovchilar (teng bog'lovchilar) 2-qism | 49-dars", description: "Teng bog'lovchilar davomi", videoUrl: "https://www.youtube.com/embed/L_UGrxguMTI", icon: "fas fa-language" },
        { id: "nem_50", title: "Plusquamperfekt | 50-dars | Nemis tilini 0 dan o'rganish", description: "O'tgan tugallangan zamon", videoUrl: "https://www.youtube.com/embed/oUIkstu-J2k", icon: "fas fa-language" },
        { id: "nem_51", title: "Qo'shma gap | 51-dars | Nemis tilini 0 dan o'rganish", description: "Qo'shma gaplar tuzilishi", videoUrl: "https://www.youtube.com/embed/QzZYcAS4KLQ", icon: "fas fa-language" },
        { id: "nem_52", title: "Ergash gap | 52-dars | Nemis tilini 0 dan o'rganish", description: "Ergash gaplar tuzilishi", videoUrl: "https://www.youtube.com/embed/jsvLHKWCOkw", icon: "fas fa-language" },
        { id: "nem_53", title: "Ergash gap - 2 | 53-dars | Nemis tilini 0 dan o'rganish", description: "Ergash gaplar davomi", videoUrl: "https://www.youtube.com/embed/j7xw1TLgxb0", icon: "fas fa-language" },
        { id: "nem_54", title: "Partizip | 54-dars | Nemis tilini 0 dan o'rganish", description: "Partizip I va Partizip II", videoUrl: "https://www.youtube.com/embed/U9oXjyp1M6k", icon: "fas fa-language" },
        { id: "nem_55", title: "Infinitiv guruhlar | 55-dars", description: "Infinitiv Gruppen (um...zu, statt...zu)", videoUrl: "https://www.youtube.com/embed/tAxIq7twiOs", icon: "fas fa-language" },
        { id: "nem_56", title: "Ko'rsatish olmoshi | 56-dars", description: "Ko'rsatish olmoshlari", videoUrl: "https://www.youtube.com/embed/oDAhTn1tlhA", icon: "fas fa-language" },
        { id: "nem_57", title: "Yoyiq aniqlovchi | 57-dars", description: "Yoyiq aniqlovchi tuzilmalari", videoUrl: "https://www.youtube.com/embed/aDm2iS11E3k", icon: "fas fa-language" },
        { id: "nem_58", title: "Otlashgan sifatlar | 58-dars", description: "Substantivierte Adjektive", videoUrl: "https://www.youtube.com/embed/n5qYX6mg1rc", icon: "fas fa-language" },
        { id: "nem_59", title: "Passiv | 59-dars | Nemis tilini 0 dan o'rganish", description: "Majhul nisbat (Passiv)", videoUrl: "https://www.youtube.com/embed/KkqrZeyItqI", icon: "fas fa-language" },
        { id: "nem_60", title: "Passivning qo'llanilishi | 60-dars", description: "Passiv qo'llanish holatlari", videoUrl: "https://www.youtube.com/embed/OEj7e5kncmQ", icon: "fas fa-language" },
        { id: "nem_61", title: "Shaxssiz Passiv. Holat passivi | 61-dars", description: "Shaxssiz va holat passivi", videoUrl: "https://www.youtube.com/embed/iMqqJRhiqEE", icon: "fas fa-language" },
        { id: "nem_62", title: "Der Konjunktiv | 62-dars | Nemis tilini 0 dan o'rganish", description: "Konjunktiv II (Er hätte...)", videoUrl: "https://www.youtube.com/embed/0GQYw4mbZ9o", icon: "fas fa-language" },
        { id: "nem_63", title: "Konjunktiv zamon shakllarining qo'llanilishi | 63-dars", description: "Konjunktiv qo'llanishi", videoUrl: "https://www.youtube.com/embed/JiZ7Mb0wgZM", icon: "fas fa-language" },
        { id: "nem_64", title: "Fe'llarning predlogsiz boshqaruvi | 64-dars", description: "Predlogsiz boshqaruv", videoUrl: "https://www.youtube.com/embed/qdwgus0Id6c", icon: "fas fa-language" },
        { id: "nem_65", title: "Fe'llarning predlogsiz boshqaruvi - 2 | 65-dars", description: "Predlogsiz boshqaruv davomi", videoUrl: "https://www.youtube.com/embed/UMcQKMMnW4g", icon: "fas fa-language" },
        { id: "nem_66", title: "Futur I va Furur II | 66-dars", description: "Kelasi zamon shakllari", videoUrl: "https://www.youtube.com/embed/QoQhCXFiG8s", icon: "fas fa-language" },
        { id: "nem_67", title: "Olmosh ravishlar | 67-dars", description: "Pronominaladverbien (dafür, darauf...)", videoUrl: "https://www.youtube.com/embed/QujReipXKf0", icon: "fas fa-language" },
        { id: "nem_68", title: "Shart ergash gaplar | 68-dars", description: "Konditionalsätze (wenn, falls)", videoUrl: "https://www.youtube.com/embed/BTc5oNmHJlY", icon: "fas fa-language" },
        { id: "nem_69", title: "Natija ergash gapli qo'shma gap | 69-dars", description: "Konsekutivsätze (so dass)", videoUrl: "https://www.youtube.com/embed/BfuWCqdETH4", icon: "fas fa-language" },
        { id: "nem_70", title: "Ravish ergash gapli qo'shma gap | 70-dars", description: "Adverbialsätze", videoUrl: "https://www.youtube.com/embed/0P_cxBNJXw4", icon: "fas fa-language" },
        { id: "nem_71", title: "Qiyos ergash gapli qo'shma gap | 71-dars", description: "Vergleichssätze (als, wie)", videoUrl: "https://www.youtube.com/embed/PNRMDM-Dv5c", icon: "fas fa-language" }
    ],
        // ===== KOREYS TILI (126 ta) - TO'LIQ =====
    koreys_tili: [
        { id: "kor_1", title: "Koreya bilan tanishuv | 1-dars | Koreys tilini 0 dan o'rganish", description: "Koreya va koreys tili haqida umumiy ma'lumot", videoUrl: "https://www.youtube.com/embed/I9RlXhc90Gk", icon: "fas fa-language" },
        { id: "kor_2", title: "Koreys tilida unlilar | 2-dars | Koreys tilini 0 dan o'rganish", description: "Koreys tilidagi unlilar va ularning talaffuzi", videoUrl: "https://www.youtube.com/embed/Flc75bM6Iyo", icon: "fas fa-language" },
        { id: "kor_3", title: "Koreys tilida undoshlar | 3-dars | Koreys tilini 0 dan o'rganish", description: "Koreys tilidagi undoshlar", videoUrl: "https://www.youtube.com/embed/6sr6gCAA2Ww", icon: "fas fa-language" },
        { id: "kor_4", title: "Koreys tilidan undoshlar (2-qism) | 4-dars", description: "Koreys undoshlari 2-qism", videoUrl: "https://www.youtube.com/embed/JHNjoPfJ3ls", icon: "fas fa-language" },
        { id: "kor_5", title: "Koreys tilida qo'sh undoshlar | 5-dars", description: "Qo'sh undoshlar", videoUrl: "https://www.youtube.com/embed/ADYGA4nSn_o", icon: "fas fa-language" },
        { id: "kor_6", title: "Koreys tilida qo'sh unlilar | 6-dars", description: "Qo'sh unlilar", videoUrl: "https://www.youtube.com/embed/kyOygc7UDtY", icon: "fas fa-language" },
        { id: "kor_7", title: "Bo'g'inlar | 7-dars | Koreys tilini 0 dan o'rganish", description: "Bo'g'in tuzilishi", videoUrl: "https://www.youtube.com/embed/eO6dB-Q7MhU", icon: "fas fa-language" },
        { id: "kor_8", title: "Koreys tilida muloqot usullari | 8-dars", description: "Muloqot iboralari", videoUrl: "https://www.youtube.com/embed/BET793KZnlQ", icon: "fas fa-language" },
        { id: "kor_9", title: "입니다/입니까 grammatikasi | 9-dars", description: "입니다/입니까 qo'shimchalari", videoUrl: "https://www.youtube.com/embed/NJNuDUhMlCo", icon: "fas fa-language" },
        { id: "kor_10", title: "이/가 va 은/는 qo'shimchalari | 10-dars", description: "Kelishik qo'shimchalari", videoUrl: "https://www.youtube.com/embed/KkbLoDxhiDg", icon: "fas fa-language" },
        { id: "kor_11", title: "이에요/예요 qo'shimchasi. Joy nomlariga oid so'zlar | 11-dars", description: "이에요/예요 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/crbVVlRIvDI", icon: "fas fa-language" },
        { id: "kor_12", title: "을/를 va 의 qo'shimchasi. Vaqtni ifodalovchi so'zlar | 12-dars", description: "을/를 va 의 qo'shimchalari", videoUrl: "https://www.youtube.com/embed/LzM-tf4L_mU", icon: "fas fa-language" },
        { id: "kor_13", title: "에 qo'shimchasi. Kun tartibiga oid so'zlar | 13-dars", description: "에 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/tQX740NofrY", icon: "fas fa-language" },
        { id: "kor_14", title: "Fe'l/sifat + 아요/어요 qo'shimchasi (hozirgi zamon) | 14-dars", description: "Hozirgi zamon qo'shimchasi", videoUrl: "https://www.youtube.com/embed/1UNTcmB1AjY", icon: "fas fa-language" },
        { id: "kor_15", title: "Koreys tilida suhbatlashamiz | 15-dars | Koreys tilini 0 dan o'rganish", description: "Suhbatlashish amaliyoti", videoUrl: "https://www.youtube.com/embed/WeZVzq2j3EA", icon: "fas fa-language" },
        { id: "kor_16", title: "Koreys tilida oilamizni tanishtiramiz! | 16-dars", description: "Oila a'zolarini tanishtirish", videoUrl: "https://www.youtube.com/embed/UTleuNu0e8w", icon: "fas fa-language" },
        { id: "kor_17", title: "Koreys tilida xitoy sanoq tizimi | 17-dars", description: "Xitoy sanoq tizimi (Sino-Korean numbers)", videoUrl: "https://www.youtube.com/embed/5Dhe6KNxxZY", icon: "fas fa-language" },
        { id: "kor_18", title: "Koreys tilida koreys sanoq tizimi | 18-dars", description: "Koreys sanoq tizimi (Native Korean numbers)", videoUrl: "https://www.youtube.com/embed/EjDj-fIQV94", icon: "fas fa-language" },
        { id: "kor_19", title: "Sana va vaqt haqida suhbatlashamiz | 19-dars", description: "Sana va vaqt ifodalari", videoUrl: "https://www.youtube.com/embed/iVfXi-EcPAE", icon: "fas fa-language" },
        { id: "kor_20", title: "O'tgan zamon fe'li va 하고 qo'shimchasi | 20-dars", description: "O'tgan zamon va 하고 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/W863_c3bWlA", icon: "fas fa-language" },
        { id: "kor_21", title: "Joylar va harakatlar. 에/에서 qo'shimchalari | 21-dars", description: "Joy va harakat ifodalari", videoUrl: "https://www.youtube.com/embed/GugF4VpJC_Y", icon: "fas fa-language" },
        { id: "kor_22", title: "Xaridga oid suhbat va 아/어 주세요 qo'shimchasi | 22-dars", description: "Xarid qilish iboralari", videoUrl: "https://www.youtube.com/embed/1o2Jopk6anI", icon: "fas fa-language" },
        { id: "kor_23", title: "(으)로; 고 십다 qo'shimchalari | 23-dars", description: "(으)로 va 고 십다 qo'shimchalari", videoUrl: "https://www.youtube.com/embed/RsAedTfqHNk", icon: "fas fa-language" },
        { id: "kor_24", title: "무슨/계속/이따가/네요 bilan tanishamiz | 24-dars", description: "무슨, 계속, 이따가, 네요 so'zlari", videoUrl: "https://www.youtube.com/embed/OQ2080fNWUI", icon: "fas fa-language" },
        { id: "kor_25", title: "아서/어서 qo'shimchasi, sevimli mashg'ulotlar | 25-dars", description: "아서/어서 sabab qo'shimchasi", videoUrl: "https://www.youtube.com/embed/9gSQrbiXJaE", icon: "fas fa-language" },
        { id: "kor_26", title: "ㄹ때; 하고 같이; (으)로 가다/오다 qo'shimchalari | 26-dars", description: "ㄹ때, 하고 같이, (으)로 가다/오다", videoUrl: "https://www.youtube.com/embed/tn-fd_Jvyd0", icon: "fas fa-language" },
        { id: "kor_27", title: "아/어 보다; (으)ㄹ 거에요 qo'shimchalari | 27-dars", description: "아/어 보다 va kelasi zamon", videoUrl: "https://www.youtube.com/embed/Z1IA23CYXDY", icon: "fas fa-language" },
        { id: "kor_28", title: "(이)나; 에서 까지 qo'shimchalari | 28-dars", description: "(이)나 va 에서 까지 qo'shimchalari", videoUrl: "https://www.youtube.com/embed/HwLi2vde4NI", icon: "fas fa-language" },
        { id: "kor_29", title: "지요, 고 qo'shimchalari; internet va qo'ng'iroqqa oid so'zlar | 29-dars", description: "지요, 고 qo'shimchalari", videoUrl: "https://www.youtube.com/embed/RN5Fgxopqew", icon: "fas fa-language" },
        { id: "kor_30", title: "(으)ㄹ게요, -는것. Tozalikka oid so'zlar | 30-dars", description: "(으)ㄹ게요 va -는것", videoUrl: "https://www.youtube.com/embed/yfielI7koMg", icon: "fas fa-language" },
        { id: "kor_31", title: "(으)면 안 되다, (으)니까 | 31-dars", description: "(으)면 안 되다 va (으)니까", videoUrl: "https://www.youtube.com/embed/gPZbvWixcdM", icon: "fas fa-language" },
        { id: "kor_32", title: "(으)ㄴ 후에, 지 마세요 va (으)면, ㅂ/습니까 | 32-dars", description: "(으)ㄴ 후에 va ㅂ/습니까", videoUrl: "https://www.youtube.com/embed/mUiUuuhmQYY", icon: "fas fa-language" },
        { id: "kor_33", title: "-(으)려고, (으)면 되다 qo'shimchalari | 33-dars", description: "-(으)려고 va (으)면 되다", videoUrl: "https://www.youtube.com/embed/-GOYUo_7r1k", icon: "fas fa-language" },
        { id: "kor_34", title: "Koreys tilida yordamchi so'zlar va bog'lovchilar | 34-dars", description: "Yordamchi so'zlar va bog'lovchilar", videoUrl: "https://www.youtube.com/embed/wU9Kijh_hYQ", icon: "fas fa-language" },
        { id: "kor_35", title: "Koreys tilida ranglar va tana a'zolari bilan tanishamiz | 35-dars", description: "Ranglar va tana a'zolari", videoUrl: "https://www.youtube.com/embed/PhM95Gz9idc", icon: "fas fa-language" },
        { id: "kor_36", title: "Koreys tilida suhbatlashamiz | 36-dars | Koreys tilini 0 dan o'rganish", description: "Suhbat amaliyoti", videoUrl: "https://www.youtube.com/embed/KQPIqjej0KQ", icon: "fas fa-language" },
        { id: "kor_37", title: "Koreys tilida suhbatlashamiz | 37-dars | Koreys tilini 0 dan o'rganish", description: "Suhbat amaliyoti 2", videoUrl: "https://www.youtube.com/embed/lyFJ8ly1uDc", icon: "fas fa-language" },
        { id: "kor_38", title: "Koreys tilida o’zimizni tanishtiramiz | 38-dars", description: "O'zini tanishtirish", videoUrl: "https://www.youtube.com/embed/5z07UzoxIRA", icon: "fas fa-language" },
        { id: "kor_39", title: "Koreys tilida chiroyli talaffuz qilamiz | 39-dars", description: "Talaffuz qoidalari", videoUrl: "https://www.youtube.com/embed/iklAVu-X0Aw", icon: "fas fa-language" },
        { id: "kor_40", title: "Koreys tilida fe'l va sifatga doir ayrim qoidalar | 40-dars", description: "Fe'l va sifat qoidalari", videoUrl: "https://www.youtube.com/embed/cmNlywZdpwc", icon: "fas fa-language" },
        { id: "kor_41", title: "고 있다; 안, 지 않다 grammatikalari | 41-dars", description: "고 있다 va inkor shakllari", videoUrl: "https://www.youtube.com/embed/KmZcVpp093Q", icon: "fas fa-language" },
        { id: "kor_42", title: "(으)려고 하다-(으)ㄹ 줄 알다/모르다 | 42-dars", description: "(으)려고 하다 va (으)ㄹ 줄 알다/모르다", videoUrl: "https://www.youtube.com/embed/SN4Z3WbGGGM", icon: "fas fa-language" },
        { id: "kor_43", title: "겠; -(으)ㄹ께요; -는/(으)ㄴ/(으)ㄹ 것 같다 | 43-dars", description: "겠, -(으)ㄹ께요, 것 같다", videoUrl: "https://www.youtube.com/embed/JriHDY7Bjno", icon: "fas fa-language" },
        { id: "kor_44", title: "Koreyscha suhbatlarni o'rganamiz | 44-dars", description: "Suhbat amaliyoti", videoUrl: "https://www.youtube.com/embed/dGLDI9V5CSc", icon: "fas fa-language" },
        { id: "kor_45", title: "아/어/여도 되다; -다가; Sifat+ot, ㅂ va ㄹ qoidalari | 45-dars", description: "아/어/여도 되다 va -다가", videoUrl: "https://www.youtube.com/embed/Tf9bJ4pYrns", icon: "fas fa-language" },
        { id: "kor_46", title: "기 전에 grammatikasi va Sifat+ot, ㅂ va ㄹ qoidalari | 46-dars", description: "기 전에 va sifat+ot", videoUrl: "https://www.youtube.com/embed/X-wcpdOfxvU", icon: "fas fa-language" },
        { id: "kor_47", title: "(으)ㄴ 지-(으)ㄴ 적이 있다/없다-게 되다 | 47-dars", description: "(으)ㄴ 지, (으)ㄴ 적이 있다/없다, 게 되다", videoUrl: "https://www.youtube.com/embed/e7PkTRAnKzg", icon: "fas fa-language" },
        { id: "kor_48", title: "ㄴ/는다/다 qo'shimchalari | 48-dars | Koreys tilini 0 dan o'rganish", description: "ㄴ/는다/다 qo'shimchalari", videoUrl: "https://www.youtube.com/embed/gZaZOKcxY0o", icon: "fas fa-language" },
        { id: "kor_49", title: "거든요; -건 -건;-건마는/건만 grammatikalari | 49-dars", description: "거든요 va -건 -건 qo'shimchalari", videoUrl: "https://www.youtube.com/embed/nWaCRJLo-lE", icon: "fas fa-language" },
        { id: "kor_50", title: "결코/절대로-경-고 나면 qo'shimchalari | 50-dars", description: "결코/절대로, 경, 고 나면", videoUrl: "https://www.youtube.com/embed/-PCZYw8ih4g", icon: "fas fa-language" },
        { id: "kor_51", title: "(으)ㄹ래요 qo'shimchasi va telefonda qisqa muloqot | 51-dars", description: "(으)ㄹ래요 va telefon muloqoti", videoUrl: "https://www.youtube.com/embed/R3j4SXzozpU", icon: "fas fa-language" },
        { id: "kor_52", title: "(으) 러 가다/오다;기/을/를 위해서 | 52-dars", description: "(으)러 가다/오다 va 위해서", videoUrl: "https://www.youtube.com/embed/mJ6e14Oi0GY", icon: "fas fa-language" },
        { id: "kor_53", title: "ㅂ 시다(으)시겠어요 qo'shimchalari; Qayerdansiz? | 53-dars", description: "ㅂ시다 va (으)시겠어요", videoUrl: "https://www.youtube.com/embed/Lxk9vTFSxBI", icon: "fas fa-language" },
        { id: "kor_54", title: "Fe'l/sifat+거나 qo'shimchasi | 54-dars", description: "거나 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/TQXsCFGR9Cg", icon: "fas fa-language" },
        { id: "kor_55", title: "아/어 하다 qo'shimchasi; Telefon raqamingiz necha? | 55-dars", description: "아/어 하다 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/WXy_D8xBAtE", icon: "fas fa-language" },
        { id: "kor_56", title: "Fe'l/sifat +기 qo'shimchasi; So'zlashuvga oid iboralar | 56-dars", description: "기 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/gTLiRpw6ruc", icon: "fas fa-language" },
        { id: "kor_57", title: "Sifat+게+fe'l qo'shimchasi | 57-dars | Koreys tilini 0 dan o'rganish", description: "게 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/wrQKTCOxglw", icon: "fas fa-language" },
        { id: "kor_58", title: "-는 대 걸리다/들다 grammatikasi | 58-dars", description: "-는 대 걸리다/들다", videoUrl: "https://www.youtube.com/embed/OTkaUVrb8dQ", icon: "fas fa-language" },
        { id: "kor_59", title: "Sifat+군요; Fe'l+는군요. Hayratni ifodalaydi | 59-dars", description: "군요 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/iSxiWpwH0g0", icon: "fas fa-language" },
        { id: "kor_60", title: "Sifat+(으)ㄴ가요? Fe'l+나요. Savol berish uslubi | 60-dars", description: "Savol shakllari", videoUrl: "https://www.youtube.com/embed/zJkXdpHEY8A", icon: "fas fa-language" },
        { id: "kor_61", title: "Sifat/fe'l -(으)ㄴ/는데요 grammatikasi | 61-dars", description: "-는데요 qo'shimchasi", videoUrl: "https://www.youtube.com/embed/kZQ57QPXg5c", icon: "fas fa-language" },
        { id: "kor_62", title: "Bog'lovchilar | 62-dars | Koreys tilini 0 dan o'rganish", description: "Bog'lovchilar haqida", videoUrl: "https://www.youtube.com/embed/0_2vb-qWQQY", icon: "fas fa-language" },
        { id: "kor_63", title: "Koreys tilida ko'chirma va o'zlashtirma gaplar | 63-dars", description: "Ko'chirma va o'zlashtirma gaplar", videoUrl: "https://www.youtube.com/embed/wtwQHrq4cZ8", icon: "fas fa-language" },
        { id: "kor_64", title: "Koreyscha maqollarni o'rganamiz | 64-dars", description: "Koreys maqollari", videoUrl: "https://www.youtube.com/embed/EUpFVjEhMlM", icon: "fas fa-language" },
        { id: "kor_65", title: "Koreya madaniyati haqida suhbatlashamiz | 65-dars", description: "Koreya madaniyati", videoUrl: "https://www.youtube.com/embed/_Nf8T9P2Jg0", icon: "fas fa-language" },
        { id: "kor_66", title: "Koreys tilida sinonimlar | 66-dars | Koreys tilini 0 dan o'rganish", description: "Sinonim so'zlar", videoUrl: "https://www.youtube.com/embed/P1gJpLAjRfc", icon: "fas fa-language" },
        { id: "kor_67", title: "Koreys tilida antonimlar | 67-dars | Koreys tilini 0 dan o'rganish", description: "Antonim so'zlar", videoUrl: "https://www.youtube.com/embed/fh5MLau-6io", icon: "fas fa-language" },
        { id: "kor_68", title: "Koreys tilida Hanja (eski xitoy iyerogliflari) | 68-dars", description: "Hanja bilan tanishuv", videoUrl: "https://www.youtube.com/embed/mv5cPp2r52k", icon: "fas fa-language" },
        { id: "kor_69", title: "Koreys tilida Hanja (eski xitoy iyerogliflari) - 2 | 69-dars", description: "Hanja 2-qism", videoUrl: "https://www.youtube.com/embed/xECyH16S8js", icon: "fas fa-language" },
        { id: "kor_70", title: "Koreys tilida sinonim/ antonimlar - 2 | 70-dars", description: "Sinonim va antonimlar", videoUrl: "https://www.youtube.com/embed/rVgftoT9rzY", icon: "fas fa-language" },
        { id: "kor_71", title: "-아/어 보이다-(으)니는 모양이다 (ko’rinmoq, o’xshamoq) | 71-dars", description: "-아/어 보이다 va 모양이다", videoUrl: "https://www.youtube.com/embed/rvH1lkv1sjQ", icon: "fas fa-language" },
        { id: "kor_72", title: "-(으)ㄹ 텐데 -(으)ㄹ 테니까 grammatikalari | 72-dars", description: "-(으)ㄹ 텐데 va -(으)ㄹ 테니까", videoUrl: "https://www.youtube.com/embed/XdHBuQ_QEUA", icon: "fas fa-language" },
        { id: "kor_73", title: "-(으)ㄹ걸요-(으)ㄹ지도 모르다 grammatikalari | 73-dars", description: "-(으)ㄹ걸요 va -(으)ㄹ지도 모르다", videoUrl: "https://www.youtube.com/embed/Hcm8mEPD_PE", icon: "fas fa-language" },
        { id: "kor_74", title: "(으)ㄴ/는 반면에-(으)ㄴ/는데도 grammatikalari | 74-dars", description: "반면에 va 는데도", videoUrl: "https://www.youtube.com/embed/RonNsvKx_so", icon: "fas fa-language" },
        { id: "kor_75", title: "Hanja ishtirokidagi so'zlar (3) | 75-dars", description: "Hanja so'zlar 3-qism", videoUrl: "https://www.youtube.com/embed/piMweptHXuc", icon: "fas fa-language" },
        { id: "kor_76", title: "서술데;반말제 grammatikalari | 76-dars", description: "서술데 va 반말제", videoUrl: "https://www.youtube.com/embed/dNHEJVvchGk", icon: "fas fa-language" },
        { id: "kor_77", title: "Hanja ishtirokidagi so'zlar (4) | 77-dars", description: "Hanja so'zlar 4-qism", videoUrl: "https://www.youtube.com/embed/vV8ut6oxDp8", icon: "fas fa-language" },
        { id: "kor_78", title: "-잖아요 qo'shimchasi; koreyscha idiomalar | 78-dars", description: "-잖아요 va idiomalar", videoUrl: "https://www.youtube.com/embed/Jp3AMJXTo7Y", icon: "fas fa-language" },
        { id: "kor_79", title: "Hanja ishtirokidagi so'zlar | 79-dars", description: "Hanja so'zlar", videoUrl: "https://www.youtube.com/embed/17-LTazcXPI", icon: "fas fa-language" },
        { id: "kor_80", title: "-는 바람에; -느라고 qo'shimchalari | 80-dars", description: "-는 바람에 va -느라고", videoUrl: "https://www.youtube.com/embed/kiZEF1jQMj0", icon: "fas fa-language" },
        { id: "kor_81", title: "ㄴ/는 탓에 va 고 해서 qo'shimchalari | 81-dars", description: "탓에 va 고 해서", videoUrl: "https://www.youtube.com/embed/7xJqI84uccI", icon: "fas fa-language" },
        { id: "kor_82", title: "Idiomalar bilan tanishamiz | 82-dars | Koreys tilini 0 dan o'rganish", description: "Koreys idiomalari", videoUrl: "https://www.youtube.com/embed/pUVXz0r6bAA", icon: "fas fa-language" },
        { id: "kor_83", title: "Idiomalar bilan tanishamiz | 83-dars | Koreys tilini 0 dan o'rganish", description: "Koreys idiomalari 2", videoUrl: "https://www.youtube.com/embed/xwoQmt-kvfU", icon: "fas fa-language" },
        { id: "kor_84", title: "Hanjaga oid so'zlar | 84-dars", description: "Hanja so'zlar", videoUrl: "https://www.youtube.com/embed/lwSt8kb7tYk", icon: "fas fa-language" },
        { id: "kor_85", title: "Idiomalarni o'rganamiz | 85-dars", description: "Idiomalar amaliyoti", videoUrl: "https://www.youtube.com/embed/LgieGyqoowY", icon: "fas fa-language" },
        { id: "kor_86", title: "Idiomalarni o'rganamiz | 86-dars", description: "Idiomalar amaliyoti 2", videoUrl: "https://www.youtube.com/embed/8SKyHl4EMpE", icon: "fas fa-language" },
        { id: "kor_87", title: "Hanjaga oid so'zlar | 87-dars", description: "Hanja so'zlar", videoUrl: "https://www.youtube.com/embed/x-vStBziZVE", icon: "fas fa-language" },
        { id: "kor_88", title: "Idiomalarni o'rganamiz | 88-dars", description: "Idiomalar amaliyoti 3", videoUrl: "https://www.youtube.com/embed/-E8ogcqAiu4", icon: "fas fa-language" },
        { id: "kor_89", title: "(으)ㄹ까 하다-고자 qo'shimchalari | 89-dars", description: "(으)ㄹ까 하다 va 고자", videoUrl: "https://www.youtube.com/embed/RFRylUzZM4w", icon: "fas fa-language" },
        { id: "kor_90", title: "Hanjaga oid so'zlar | 90-dars", description: "Hanja so'zlar", videoUrl: "https://www.youtube.com/embed/apGwi7hOe7Y", icon: "fas fa-language" },
        { id: "kor_91", title: "Bankdagi suhbat | 91-dars | Koreys tilini 0 dan o'rganish", description: "Bankda ishlatiladigan iboralar", videoUrl: "https://www.youtube.com/embed/HSXmMagTdsE", icon: "fas fa-language" },
        { id: "kor_92", title: "Shifoxonadagi suhbat | 92-dars | Koreys tilini 0 dan o'rganish", description: "Shifoxonada ishlatiladigan iboralar", videoUrl: "https://www.youtube.com/embed/bJObJrDmha0", icon: "fas fa-language" },
        { id: "kor_93", title: "Koreys tilida meva va sabzavotlar | 93-dars", description: "Meva va sabzavot nomlari", videoUrl: "https://www.youtube.com/embed/pfYayhdRMQY", icon: "fas fa-language" },
        { id: "kor_94", title: "(으)려던 참이다 va -(으)ㄹ 겸 -(으)ㄹ 겸 grammatikalari | 94-dars", description: "(으)려던 참이다 va 겸", videoUrl: "https://www.youtube.com/embed/5t0LrhZdoxU", icon: "fas fa-language" },
        { id: "kor_95", title: "Idiomalar | 95-dars | Koreys tilini 0 dan o'rganish", description: "Koreys idiomalari", videoUrl: "https://www.youtube.com/embed/BlzNQjYxtGo", icon: "fas fa-language" },
        { id: "kor_96", title: "아/어야 지요 ; ㄹ 만하다 qo'shimchalari | 96-dars", description: "아/어야 지요 va ㄹ 만하다", videoUrl: "https://www.youtube.com/embed/w8tdcwCeeyg", icon: "fas fa-language" },
        { id: "kor_97", title: "도록 하다; 지 그래요? qo'shimchalari | 97-dars", description: "도록 하다 va 지 그래요", videoUrl: "https://www.youtube.com/embed/OChBf2k2mcI", icon: "fas fa-language" },
        { id: "kor_98", title: "So'zlashuv darsi | 98-dars | Koreys tilini 0 dan o'rganish", description: "So'zlashuv amaliyoti", videoUrl: "https://www.youtube.com/embed/AXTUB0XV_Y8", icon: "fas fa-language" },
        { id: "kor_99", title: "Tozalikka oid iboralar | 99-dars | Koreys tilini 0 dan o'rganish", description: "Tozalikka oid so'zlar", videoUrl: "https://www.youtube.com/embed/Gkt9anWPcAU", icon: "fas fa-language" },
        { id: "kor_100", title: "So'zlashuv darsi | 100-dars | Koreys tilini 0 dan o'rganish", description: "So'zlashuv amaliyoti", videoUrl: "https://www.youtube.com/embed/SND10IMpy24", icon: "fas fa-language" },
        { id: "kor_101", title: "Tinglab tushunamiz | 101-dars | Koreys tilini 0 dan o'rganish", description: "Tinglab tushunish mashqi", videoUrl: "https://www.youtube.com/embed/m4BSnGkX_Qs", icon: "fas fa-language" },
        { id: "kor_102", title: "Tinglab tushunamiz(2-qism) | 102-dars", description: "Tinglab tushunish 2-qism", videoUrl: "https://www.youtube.com/embed/43UAY-vXoq0", icon: "fas fa-language" },
        { id: "kor_103", title: "Tinglab tushunamiz(3-qism) | 103-dars", description: "Tinglab tushunish 3-qism", videoUrl: "https://www.youtube.com/embed/Wm_E-XNVDEU", icon: "fas fa-language" },
        { id: "kor_104", title: "O'qish mashqi va -기 바라다 | 104-dars", description: "O'qish mashqi va 기 바라다", videoUrl: "https://www.youtube.com/embed/hWq_xVBk0pc", icon: "fas fa-language" },
        { id: "kor_105", title: "O'qish mashqi va -아/어 드리다 qo'shimchasi | 105-dars", description: "O'qish mashqi va 드리다", videoUrl: "https://www.youtube.com/embed/rBM6nCnBp74", icon: "fas fa-language" },
        { id: "kor_106", title: "O'qish mashqi va 바로바로 | 106-dars", description: "O'qish mashqi va 바로바로", videoUrl: "https://www.youtube.com/embed/RH9lWuO7r8w", icon: "fas fa-language" },
        { id: "kor_107", title: "Grammatik sinonimlar | 107-dars", description: "Grammatik sinonimlar 1-qism", videoUrl: "https://www.youtube.com/embed/gm-1XhMiQZ8", icon: "fas fa-language" },
        { id: "kor_108", title: "Grammatik sinonimlar(2-qism) | 108-dars", description: "Grammatik sinonimlar 2-qism", videoUrl: "https://www.youtube.com/embed/qN66WUvrySY", icon: "fas fa-language" },
        { id: "kor_109", title: "Grammatik sinonimlar(3-qism) | 109-dars", description: "Grammatik sinonimlar 3-qism", videoUrl: "https://www.youtube.com/embed/OpSJWTxmM34", icon: "fas fa-language" },
        { id: "kor_110", title: "Grammatik sinonimlar(4-qism) | 110-dars", description: "Grammatik sinonimlar 4-qism", videoUrl: "https://www.youtube.com/embed/CKwdTVtWxnA", icon: "fas fa-language" },
        { id: "kor_111", title: "Grammatik sinonimlar(5-qism) | 111-dars", description: "Grammatik sinonimlar 5-qism", videoUrl: "https://www.youtube.com/embed/SdEVqMTfrjo", icon: "fas fa-language" },
        { id: "kor_112", title: "Grammatik sinonimlar(6-qism) | 112-dars", description: "Grammatik sinonimlar 6-qism", videoUrl: "https://www.youtube.com/embed/Z3vB2wXVHgk", icon: "fas fa-language" },
        { id: "kor_113", title: "Grammatik sinonimlar(7-qism) | 113-dars", description: "Grammatik sinonimlar 7-qism", videoUrl: "https://www.youtube.com/embed/rczigG_l19g", icon: "fas fa-language" },
        { id: "kor_114", title: "Grammatik sinonimlar(8-qism) | 114-dars", description: "Grammatik sinonimlar 8-qism", videoUrl: "https://www.youtube.com/embed/WAVCpDL5ZFA", icon: "fas fa-language" },
        { id: "kor_115", title: "Grammatik sinonimlar(9-qism) | 115-dars", description: "Grammatik sinonimlar 9-qism", videoUrl: "https://www.youtube.com/embed/Oqq5lP60wBM", icon: "fas fa-language" },
        { id: "kor_116", title: "Koreys tilida sinonim so'zlar | 116-dars", description: "Sinonim so'zlar 1-qism", videoUrl: "https://www.youtube.com/embed/VJqgTJQboLY", icon: "fas fa-language" },
        { id: "kor_117", title: "Koreys tilida sinonim so'zlar (2-qism) | 117-dars", description: "Sinonim so'zlar 2-qism", videoUrl: "https://www.youtube.com/embed/Q3d4yB68fVQ", icon: "fas fa-language" },
        { id: "kor_118", title: "Koreys tilida sinonim so'zlar (3-qism) | 118-dars", description: "Sinonim so'zlar 3-qism", videoUrl: "https://www.youtube.com/embed/wrIeNcn_Bxc", icon: "fas fa-language" },
        { id: "kor_119", title: "Koreys tilida sinonim so'zlar (4-qism) | 119-dars", description: "Sinonim so'zlar 4-qism", videoUrl: "https://www.youtube.com/embed/JvWfvKTCC_w", icon: "fas fa-language" },
        { id: "kor_120", title: "Koreyscha iboralar (1-qism) | 120-dars", description: "Koreys iboralari 1-qism", videoUrl: "https://www.youtube.com/embed/S6Xo6G429dQ", icon: "fas fa-language" },
        { id: "kor_121", title: "Koreyscha iboralar (2-qism) | 121-dars", description: "Koreys iboralari 2-qism", videoUrl: "https://www.youtube.com/embed/aQd8SznAteI", icon: "fas fa-language" },
        { id: "kor_122", title: "Koreyscha qisqartmalar | 122-dars", description: "Koreys qisqartmalari 1-qism", videoUrl: "https://www.youtube.com/embed/E5hwcEErxT0", icon: "fas fa-language" },
        { id: "kor_123", title: "Koreyscha qisqartmalar (2-qism) | 123-dars", description: "Koreys qisqartmalari 2-qism", videoUrl: "https://www.youtube.com/embed/jCxyYBSF208", icon: "fas fa-language" },
        { id: "kor_124", title: "Mustahkamlash (1-qism) | 124-dars", description: "O'tilgan mavzularni mustahkamlash 1", videoUrl: "https://www.youtube.com/embed/yL8PR64YlQM", icon: "fas fa-language" },
        { id: "kor_125", title: "Mustahkamlash (2-qism) | 125-dars", description: "O'tilgan mavzularni mustahkamlash 2", videoUrl: "https://www.youtube.com/embed/XjhME_aardY", icon: "fas fa-language" },
        { id: "kor_126", title: "Madaniyatlararo muloqot | 126-dars | Koreys tilini 0 dan o'rganish", description: "Koreys madaniyati va muloqot qoidalari", videoUrl: "https://www.youtube.com/embed/1wj36pMOZQY", icon: "fas fa-language" }
    ],

// ===== GRAFIK DIZAYN (57 ta) - TO'LIQ =====
grafik_dizayn: [
    { id: "gd_1", title: "Grafik dizayn qanday kasb?", description: "Grafik dizayn kasbi haqida umumiy ma'lumot", videoUrl: "https://www.youtube.com/embed/N5qV8o77TvQ", icon: "fas fa-palette" },
    { id: "gd_2", title: "Grafik dizayn qanday yo'nalishlarga ega?", description: "Grafik dizayn yo'nalishlari", videoUrl: "https://www.youtube.com/embed/erG8ptVtcK8", icon: "fas fa-palette" },
    { id: "gd_3", title: "SMM dizayn nima?", description: "SMM dizayn haqida", videoUrl: "https://www.youtube.com/embed/tjH3syzXYOI", icon: "fas fa-palette" },
    { id: "gd_4", title: "Brend dizayn nima?", description: "Brend dizayn tushunchasi", videoUrl: "https://www.youtube.com/embed/hlCh8KU995g", icon: "fas fa-palette" },
    { id: "gd_5", title: "Logo dizayn nima?", description: "Logo dizayn asoslari", videoUrl: "https://www.youtube.com/embed/OeCy-Gryxhw", icon: "fas fa-palette" },
    { id: "gd_6", title: "Logo dizayn texnologiyasi", description: "Logo yaratish texnologiyasi", videoUrl: "https://www.youtube.com/embed/LUyRe5Qq4xk", icon: "fas fa-palette" },
    { id: "gd_7", title: "Logo qanday bo'lishi kerak?", description: "Logotiplarga qo'yiladigan talablar", videoUrl: "https://www.youtube.com/embed/UI-wbJb_LTw", icon: "fas fa-palette" },
    { id: "gd_8", title: "Logo uchun g'oya olish", description: "Kreativ g'oyalar olish usullari", videoUrl: "https://www.youtube.com/embed/Bafx99Q9Dsw", icon: "fas fa-palette" },
    { id: "gd_9", title: "Boshlang'ich darajadagi SMM dizaynini tayyorlaymiz!", description: "SMM dizayn amaliyoti", videoUrl: "https://www.youtube.com/embed/KKsMeuOR2eU", icon: "fas fa-palette" },
    { id: "gd_10", title: "Biznes card tayyorlash", description: "Biznes karta dizayni", videoUrl: "https://www.youtube.com/embed/FPTCLsFq3h8", icon: "fas fa-palette" },
    { id: "gd_11", title: "Roll up dizayn tayyorlash", description: "Roll up banner dizayni", videoUrl: "https://www.youtube.com/embed/zp9WxTQ5MP4", icon: "fas fa-palette" },
    { id: "gd_12", title: "Katalog dizayn tayyorlash", description: "Katalog dizayn yaratish", videoUrl: "https://www.youtube.com/embed/prpu5gC_qHA", icon: "fas fa-palette" },
    { id: "gd_13", title: "Billboard tayyorlash", description: "Billboard (tashqi reklama) dizayni", videoUrl: "https://www.youtube.com/embed/f2Ql1WwHKck", icon: "fas fa-palette" },
    { id: "gd_14", title: "Flayer dizayn tayyorlash", description: "Flayer (varaqa) dizayni", videoUrl: "https://www.youtube.com/embed/eN5m0pCz2p8", icon: "fas fa-palette" },
    { id: "gd_15", title: "Etiketka dizayn tayyorlash", description: "Yorliq (etiketka) dizayni", videoUrl: "https://www.youtube.com/embed/7ioq58OdHUM", icon: "fas fa-palette" },
    { id: "gd_16", title: "Minimalist SMD poster tayyorlash", description: "Minimalist poster dizayni", videoUrl: "https://www.youtube.com/embed/bBFiZYAaNYw", icon: "fas fa-palette" },
    { id: "gd_17", title: "Photoshopda dubl ekspozitsiya yasash", description: "Double exposure effekti", videoUrl: "https://www.youtube.com/embed/fLUUvijg6RE", icon: "fas fa-palette" },
    { id: "gd_18", title: "Neon matn effekti GIF yasash", description: "Neon matn va GIF animatsiya", videoUrl: "https://www.youtube.com/embed/KH_-q4jMSYo", icon: "fas fa-palette" },
    { id: "gd_19", title: "Photoshop dasturida kompozitsiya yasash", description: "Kompozitsiya yaratish", videoUrl: "https://www.youtube.com/embed/ut7v8JBcfjs", icon: "fas fa-palette" },
    { id: "gd_20", title: "Photoshop interfeysi bilan tanishish", description: "Photoshop asoslari", videoUrl: "https://www.youtube.com/embed/ayCPlwliT8w", icon: "fas fa-palette" },
    { id: "gd_21", title: "Obyektlarni belgilash va qirqish", description: "Selection va Cropping", videoUrl: "https://www.youtube.com/embed/4AVUVDyZSsU", icon: "fas fa-palette" },
    { id: "gd_22", title: "Photoshopda obyektlarni belgilash uslublari", description: "Selection tool'lar", videoUrl: "https://www.youtube.com/embed/IWSzV2TwBps", icon: "fas fa-palette" },
    { id: "gd_23", title: "Shakllar bilan tanishish", description: "Shape tool'lar", videoUrl: "https://www.youtube.com/embed/ve0b5WTu0dE", icon: "fas fa-palette" },
    { id: "gd_24", title: "Shakllar yordamida oddiy illustratsiya tayyorlash", description: "Illustratsiya yaratish", videoUrl: "https://www.youtube.com/embed/HJuPNvlLUJg", icon: "fas fa-palette" },
    { id: "gd_25", title: "Pen tool bilan ishlash", description: "Pen tool asoslari", videoUrl: "https://www.youtube.com/embed/4VyP_hROPZc", icon: "fas fa-palette" },
    { id: "gd_26", title: "Pen tool yordamida illustratsiya chizish", description: "Pen tool bilan chizish", videoUrl: "https://www.youtube.com/embed/3fjOecXjZi0", icon: "fas fa-palette" },
    { id: "gd_27", title: "Rasmlarda rang effektlaridan foydalanish", description: "Rang effektlari", videoUrl: "https://www.youtube.com/embed/s21mzTMJ5YA", icon: "fas fa-palette" },
    { id: "gd_28", title: "Photoshopda suratdan obyektlarni o'chirish", description: "Object removal", videoUrl: "https://www.youtube.com/embed/eCNKDzg7TBU", icon: "fas fa-palette" },
    { id: "gd_29", title: "Grafik dizayner nima ish qiladi?", description: "Dizayner vazifalari", videoUrl: "https://www.youtube.com/embed/oYep6V-hv2g", icon: "fas fa-palette" },
    { id: "gd_30", title: "Grafik dizayn sohasida mutaxassis bo'lish", description: "Mutaxassis bo'lish yo'li", videoUrl: "https://www.youtube.com/embed/dSpZVdwmm8c", icon: "fas fa-palette" },
    { id: "gd_31", title: "Grafik dizaynerlar rassom bo'lishi shartmi?", description: "Dizayn va rassomchilik", videoUrl: "https://www.youtube.com/embed/zttbO8I4mUs", icon: "fas fa-palette" },
    { id: "gd_32", title: "Kreativlik nima?", description: "Kreativlik haqida", videoUrl: "https://www.youtube.com/embed/psNm3sVhekw", icon: "fas fa-palette" },
    { id: "gd_33", title: "Grafik dizayn yo'nalishidan ochiq dars", description: "Ochiq dars", videoUrl: "https://www.youtube.com/embed/nBYtHQSr8dk", icon: "fas fa-palette" },
    { id: "gd_34", title: "Noutbuk bilan mijozning boshini yorgingiz keladi", description: "Mijozlar bilan ishlash", videoUrl: "https://www.youtube.com/embed/zN1z2rpuvYc", icon: "fas fa-palette" },
    { id: "gd_35", title: "Bitta logotipni qancha vaqtda tayyorlash mumkin?", description: "Logo tayyorlash vaqti", videoUrl: "https://www.youtube.com/embed/DxQMy9NVMes", icon: "fas fa-palette" },
    { id: "gd_36", title: "Grafik va Web dizayn sohasiga kirish", description: "Dizayn sohasiga kirish", videoUrl: "https://www.youtube.com/embed/AnbwD9p2ul8", icon: "fas fa-palette" },
    { id: "gd_37", title: "Grafik dizaynda PRO bo'lish uchun qancha vaqt ketadi?", description: "PRO bo'lish vaqti", videoUrl: "https://www.youtube.com/embed/C4dFoM6RIGw", icon: "fas fa-palette" },
    { id: "gd_38", title: "Kimlar grafik dizayner bo'la olmaydi?", description: "Dizayner bo'lish cheklovlari", videoUrl: "https://www.youtube.com/embed/bzte_z81dPU", icon: "fas fa-palette" },
    { id: "gd_39", title: "Dasturchilarga matematika qanchalik muhim", description: "Matematika va dasturlash", videoUrl: "https://www.youtube.com/embed/804Om1dsKM8", icon: "fas fa-palette" },
    { id: "gd_40", title: "Dizaynerlar va SMM menejerlar", description: "Dizayner va SMM hamkorligi", videoUrl: "https://www.youtube.com/embed/LEpJoJrAX10", icon: "fas fa-palette" },
    { id: "gd_41", title: "Ideya kelmay qolsa, deadline uzaytiriladimi?", description: "Deadline haqida", videoUrl: "https://www.youtube.com/embed/VS27Vr7gpzE", icon: "fas fa-palette" },
    { id: "gd_42", title: "Brend va brending", description: "Brend tushunchasi", videoUrl: "https://www.youtube.com/embed/l6J-c2QyFp4", icon: "fas fa-palette" },
    { id: "gd_43", title: "Dizaynerda qanday xislatlar bo'lishi kerak?", description: "Dizayner xususiyatlari", videoUrl: "https://www.youtube.com/embed/yj0Js6NKaZA", icon: "fas fa-palette" },
    { id: "gd_44", title: "Daromadga qiziqib kasb tanlasangiz", description: "Kasb tanlash maslahati", videoUrl: "https://www.youtube.com/embed/dE8A17aa23M", icon: "fas fa-palette" },
    { id: "gd_45", title: "Logo marafon musobaqasi", description: "Logo marafoni", videoUrl: "https://www.youtube.com/embed/yi9W7fDGVOQ", icon: "fas fa-palette" },
    { id: "gd_46", title: "Dizayner ham odammi? | Dizayn choyxona", description: "Dizayn suhbati", videoUrl: "https://www.youtube.com/embed/mrpDuqQwu8A", icon: "fas fa-palette" },
    { id: "gd_47", title: "Grafik dizayner o'zi kim?", description: "Dizayner kim?", videoUrl: "https://www.youtube.com/embed/-vUZmYolilI", icon: "fas fa-palette" },
    { id: "gd_48", title: "Kimlar grafik dizayner bo'la oladi?", description: "Dizayner bo'lish imkoniyati", videoUrl: "https://www.youtube.com/embed/eO0XnI1PKKA", icon: "fas fa-palette" },
    { id: "gd_49", title: "Qadoq dizayni orqali mahsulotingizni 10x ko'proq sotasiz!", description: "Qadoq dizayni", videoUrl: "https://www.youtube.com/embed/1HZOQC5FFYY", icon: "fas fa-palette" },
    { id: "gd_50", title: "Nike va uning umrbod shartnomalari", description: "Nike brendi tarixi", videoUrl: "https://www.youtube.com/embed/x3XHsLl32zU", icon: "fas fa-palette" },
    { id: "gd_51", title: "Siqilgan bolachalar, la'nati perfeksionizm", description: "Perfeksionizm haqida", videoUrl: "https://www.youtube.com/embed/73d7dbpx9U4", icon: "fas fa-palette" },
    { id: "gd_52", title: "Sun'iy intellekt insonni tajribali qilib qo'ya oladimi?", description: "AI va inson", videoUrl: "https://www.youtube.com/embed/NcnhhT0PktQ", icon: "fas fa-palette" },
    { id: "gd_53", title: "Grafik dizayn introvertlar uchunmi?", description: "Introvertlar uchun dizayn", videoUrl: "https://www.youtube.com/embed/7fqcYOdxr4o", icon: "fas fa-palette" },
    { id: "gd_54", title: "O'z kasbingizni topolmayapsizmi? Bu soha siz uchun", description: "Kasb tanlash", videoUrl: "https://www.youtube.com/embed/4BzZjgPO0eU", icon: "fas fa-palette" },
    { id: "gd_55", title: "Grafik dizayn qanday soha?", description: "Dizayn sohasi", videoUrl: "https://www.youtube.com/embed/GLmJRH641IQ", icon: "fas fa-palette" },
    { id: "gd_56", title: "Kimlar bu sohaga kirishi mumkin?", description: "Dizaynga kirish", videoUrl: "https://www.youtube.com/embed/U8wiI4tQDJQ", icon: "fas fa-palette" },
    { id: "gd_57", title: "AI grafik dizaynerlarni ishsiz qoldiradimi?", description: "AI va dizayner kelajagi", videoUrl: "https://www.youtube.com/embed/kL6JUAphBFM", icon: "fas fa-palette" }
],// ===== ALIFBO (1 TA TO'LIQ VIDEO KURS) =====
alifbo: [
    {
        id: "alf_1",
        title: "Bek va Lola - O'zbek Alifbosini O'rganamiz!",
        description: "Bek va Lola qahramonlari bilan birga o‘zbek alifbosidagi barcha harflarni qo‘shiqlar va o‘yinlar orqali o‘rganamiz. Bolalar uchun qiziqarli va ta'limiy multfilm.",
        videoUrl: "https://www.youtube.com/embed/uWp8QDBECio",
        icon: "fas fa-apple-alt"
    }
],
    // ===== QIZIQARLI BO'LIM =====
// ===== MOXIR QO'LLAR (191 ta) - TO'LIQ =====
moxir_qollar: [
    { id: "moxir_1", title: "10 Genius Idea That Will Make Your Life Easier || UseFull DIY Ideas", description: "Hayotni osonlashtiradigan 10 ta ajoyib DIY g'oya", videoUrl: "https://www.youtube.com/embed/QjKhB_Lpi0Q", icon: "fas fa-hands" },
    { id: "moxir_2", title: "PAPER FLOWER WALL HANGING | PAPER ROSE FLOWER CRAFT| PAPER ROSE WALL CRAFT", description: "Qog'oz gul devor bezagi", videoUrl: "https://www.youtube.com/embed/ysW4V5rsRvQ", icon: "fas fa-hands" },
    { id: "moxir_3", title: "EVERYDAY OBJECTS as cakes! - Amazing CAKES", description: "Kundalik buyumlar - ajoyib tortlar", videoUrl: "https://www.youtube.com/embed/gvSmc8_x5jk", icon: "fas fa-hands" },
    { id: "moxir_4", title: "10 Genius Paper Craft Idea !!! DIY Room Decor !!! Wall Hanging", description: "10 ta ajoyib qog'oz hunarmandchilik g'oyasi", videoUrl: "https://www.youtube.com/embed/JTC3CS6qjlQ", icon: "fas fa-hands" },
    { id: "moxir_5", title: "3 Different Styles Veni Making At Home | DIY | Hair accessories", description: "3 xil usulda soch aksessuarlari yasash", videoUrl: "https://www.youtube.com/embed/JKiC07J4uTw", icon: "fas fa-hands" },
    { id: "moxir_6", title: "7 CREATIVE DOORMATS IDEAS from OLD SAREE & CLOTHES", description: "Eski kiyimlardan 7 ta kreativ eshik taglik", videoUrl: "https://www.youtube.com/embed/4CrBObUF8y0", icon: "fas fa-hands" },
    { id: "moxir_7", title: "❤️️Посмотрите Какие КРАСИВЫЕ и ПЫШНЫЕ ЦВЕТЫ Получились❤️️ Канзаши новинки", description: "Chiroyli lenta gullari - Kanzashi", videoUrl: "https://www.youtube.com/embed/Rti8dRn5ZBY", icon: "fas fa-hands" },
    { id: "moxir_8", title: "Цветы из лент. Новый лепесток. МК. Канзаши. / DIY. Kanzashi. Ribbon flowers", description: "Lentadan gul yasash - yangi gulbarg", videoUrl: "https://www.youtube.com/embed/2hdBaKIIJG8", icon: "fas fa-hands" },
    { id: "moxir_9", title: "Hand Embroidery Amazing Trick# Easy Flower Embroidery Trick with Scale# Sewing Hack", description: "Qo'l kashtachilik - oson gul kashtasi", videoUrl: "https://www.youtube.com/embed/tfccaKCX78o", icon: "fas fa-hands" },
    { id: "moxir_10", title: "DIY Ribbon flower with beads/ grosgrain flowers with beads tutorial", description: "Munchoqli lenta gul yasash", videoUrl: "https://www.youtube.com/embed/Ny5GE42IVyI", icon: "fas fa-hands" },
    { id: "moxir_11", title: "Amazing Ribbon Flower Craft Ideas - Hand Embroidery Design Trick", description: "Ajoyib lenta gul hunarmandchiligi", videoUrl: "https://www.youtube.com/embed/4yxW6eAcRq0", icon: "fas fa-hands" },
    { id: "moxir_12", title: "plastic bottle craft idea | best out of waste | plastic bottle reuse idea", description: "Plastik butilkadan hunarmandchilik", videoUrl: "https://www.youtube.com/embed/42RMF1cH6ZI", icon: "fas fa-hands" },
    { id: "moxir_13", title: "বোতলের ক্যাপ দিয়ে কানের ঝুমকা // Bottle Cap Silk Thread Jhumkas", description: "Butilka qopqog'idan sirg'alar", videoUrl: "https://www.youtube.com/embed/WSj8djYrlzQ", icon: "fas fa-hands" },
    { id: "moxir_14", title: "बेकार केन से बनाए केक सजाने की नोजल्स | HOME MADE NOZZLES FROM WASTE CAN", description: "Konserva bankasidan tort bezash nozullari", videoUrl: "https://www.youtube.com/embed/oRjnow602Z8", icon: "fas fa-hands" },
    { id: "moxir_15", title: "19 TRUQUES COM SABONETES QUE TE DEIXARÃO MARAVILHADA", description: "Sovun bo'laklari bilan 19 ta hiyla", videoUrl: "https://www.youtube.com/embed/FyfrteVS0O4", icon: "fas fa-hands" },
    { id: "moxir_16", title: "26 КРУТЫХ ШТУК ИЗ БУМАГИ || Простые оригами и бумажные поделки", description: "26 ta ajoyib qog'oz buyumlar", videoUrl: "https://www.youtube.com/embed/jQaYx6U8U6c", icon: "fas fa-hands" },
    { id: "moxir_17", title: "फोम के गुलाब का गुलदस्ता बनाने का आसान तरीका | DIY FOAM SHEET ROSE FLOWER", description: "Ko'pikli qog'ozdan atirgul guldastasi", videoUrl: "https://www.youtube.com/embed/VdVGDocfWKw", icon: "fas fa-hands" },
    { id: "moxir_18", title: "DIY One Minute Rose (2nd Way)", description: "1 daqiqada atirgul yasash (2-usul)", videoUrl: "https://www.youtube.com/embed/OZRY1e4cmsk", icon: "fas fa-hands" },
    { id: "moxir_19", title: "Beautiful Birthday Greeting Card Idea | DIY Birthday POP-UP card", description: "Chiroyli tug'ilgan kun kartochkasi", videoUrl: "https://www.youtube.com/embed/yuziqpr6840", icon: "fas fa-hands" },
    { id: "moxir_20", title: "top 10 wrapping flower tutorial || How to wrap a bouquet of flowers", description: "Guldasta o'rash bo'yicha 10 ta usul", videoUrl: "https://www.youtube.com/embed/lactXOFucfA", icon: "fas fa-hands" },
    { id: "moxir_21", title: "Цветы из лент 2.5cm/🌺 Очень легкий вариант/🌺 Ribbon Flowes/Tutorial/D.I.Y", description: "2.5 sm lentalardan gullar", videoUrl: "https://www.youtube.com/embed/sq0wk3nIzYk", icon: "fas fa-hands" },
    { id: "moxir_22", title: "Amazing Comb Trick How to make a ribbon Bow in 1 minute", description: "Taroq bilan 1 daqiqada lenta bog'ich yasash", videoUrl: "https://www.youtube.com/embed/jtat6Y4Ao-Q", icon: "fas fa-hands" },
    { id: "moxir_23", title: "Бумажные розы легко и очень быстро за 5 минут своими руками из цветной бумаги", description: "5 daqiqada rangli qog'ozdan atirgul", videoUrl: "https://www.youtube.com/embed/6DL9dFvKWQE", icon: "fas fa-hands" },
    { id: "moxir_24", title: "3 MOST FASTEST DESIGN DIY PURSE BAG FROM OLD JEANS", description: "Eski jinsidan 3 ta tezkor sumka", videoUrl: "https://www.youtube.com/embed/-0fCSiosFHM", icon: "fas fa-hands" },
    { id: "moxir_25", title: "5 Flower vase decoration ideas with jute | Home decoration ideas", description: "Jut bilan guldon bezash uchun 5 ta g'oya", videoUrl: "https://www.youtube.com/embed/f7VDybzpHHk", icon: "fas fa-hands" },
    { id: "moxir_26", title: "Amazing Ribbon Flower Craft Ideas - Hand Embroidery Design Trick", description: "Ajoyib lenta gul hunarmandchiligi", videoUrl: "https://www.youtube.com/embed/4yxW6eAcRq0", icon: "fas fa-hands" },
    { id: "moxir_27", title: "8 Beautiful Wall Hanging Ideas !! DIY HandMade Things", description: "8 ta chiroyli devor bezaklari", videoUrl: "https://www.youtube.com/embed/_ueG6zM9W4Q", icon: "fas fa-hands" },
    { id: "moxir_28", title: "HOW TO MAKE easy PHONE CASE/COVER | PHONE WALLET using cardboard", description: "Kartondan telefon qutisi yasash", videoUrl: "https://www.youtube.com/embed/550t0yOtU_Q", icon: "fas fa-hands" },
    { id: "moxir_29", title: "DIY 3D Floral Letters | DIY 3D Letters for Birthday Decoration", description: "3D gulli harflar - tug'ilgan kun bezagi", videoUrl: "https://www.youtube.com/embed/i-lpFky7nFA", icon: "fas fa-hands" },
    { id: "moxir_30", title: "RAK MAKE UP Cantik dari Stik Es Krim ! Kreasi | Popsicle Stick Crafts", description: "Muzqaymoq tayoqchalaridan kosmetika organizeri", videoUrl: "https://www.youtube.com/embed/HJX4B4M4nMQ", icon: "fas fa-hands" },
    { id: "moxir_31", title: "DIY-MINI ORGANZA ROSES QUICK TO MAKE!! EASY AND BEAUTIFUL!!!^^", description: "Organza matodan mini atirgullar", videoUrl: "https://www.youtube.com/embed/RvYrALYVySA", icon: "fas fa-hands" },
    { id: "moxir_32", title: "20 НЕВЕРОЯТНЫХ НОВОГОДНИХ САМОДЕЛОК", description: "20 ta ajoyib Yangi yil qo'l san'atlari", videoUrl: "https://www.youtube.com/embed/xNdbO_1BgS0", icon: "fas fa-hands" },
    { id: "moxir_33", title: "30 ЛАЙФХАКОВ ДЛЯ МАКИЯЖА, СПОСОБНЫХ ИЗМЕНИТЬ ЖИЗНЬ ЛЮБОЙ ЖЕНЩИНЫ", description: "Makiyaj uchun 30 ta layfxak", videoUrl: "https://www.youtube.com/embed/FAwDMDXOmn4", icon: "fas fa-hands" },
    { id: "moxir_34", title: "Символ 2020 года. Мышка. Как сделать мышку за 15 минут из бумаги.", description: "15 daqiqada qog'ozdan sichqoncha yasash", videoUrl: "https://www.youtube.com/embed/lZnraTqzAKo", icon: "fas fa-hands" },
    { id: "moxir_35", title: "5 AMAZING PAPER CHRISTMAS DECORATIONS TO DO IN 5 MINUTES", description: "5 daqiqada 5 ta Rojdestvo bezaklari", videoUrl: "https://www.youtube.com/embed/hAsNRTrUBeU", icon: "fas fa-hands" },
    { id: "moxir_36", title: "Paper Flower Backdrop Tutorial with Free Template | DIY Paper Flowers", description: "Qog'oz gul fon bezagi - andoza bilan", videoUrl: "https://www.youtube.com/embed/5x3Wx_rSyFQ", icon: "fas fa-hands" },
    { id: "moxir_37", title: "Papel picado 2 pequeños cuadrados", description: "Kichik kvadratlardan kesilgan qog'oz", videoUrl: "https://www.youtube.com/embed/vfjGY133aDQ", icon: "fas fa-hands" },
    { id: "moxir_38", title: "How beautiful it is to cut a paper snowflake. Paper snowflake tutorial", description: "Qog'oz qor parchasini chiroyli kesish", videoUrl: "https://www.youtube.com/embed/p6XmvKvgU_k", icon: "fas fa-hands" },
    { id: "moxir_39", title: "Knitted Snowman. Master Class. Part 2.", description: "Trikotaj qor odam - master-klass 2-qism", videoUrl: "https://www.youtube.com/embed/eVgyMBs-QNw", icon: "fas fa-hands" },
    { id: "moxir_40", title: "Easy Paper Star for Christmas - How to make an easy paper snowflake", description: "Rojdestvo uchun oson qog'oz yulduz", videoUrl: "https://www.youtube.com/embed/CdndXaH2VSs", icon: "fas fa-hands" },
    { id: "moxir_41", title: "TOP 4 SNOWFLIES ❄ FROM PAPER 3d and beautiful", description: "Qog'ozdan 4 ta 3D qor parchasi", videoUrl: "https://www.youtube.com/embed/xcTjj2SEizw", icon: "fas fa-hands" },
    { id: "moxir_42", title: "как вырезать снежинки из бумаги. СНЕЖИНКА-МЫШЬ/ DIY", description: "Qog'ozdan sichqoncha qor parchasi kesish", videoUrl: "https://www.youtube.com/embed/GqqAoIkNXhM", icon: "fas fa-hands" },
    { id: "moxir_43", title: "40 ПРОСТЫХ СПОСОБОВ УКРАСИТЬ ТОРТЫ КАК ПРОФИ", description: "Tortlarni bezashning 40 ta oson usuli", videoUrl: "https://www.youtube.com/embed/5U4cbRJ53Bc", icon: "fas fa-hands" },
    { id: "moxir_44", title: "Roses Heart Making With ClothBag | Valentines Day Gift", description: "Mato xaltadan atirgullar yuragi", videoUrl: "https://www.youtube.com/embed/NoT7A7omxzU", icon: "fas fa-hands" },
    { id: "moxir_45", title: "DIY 4 Best Home Decor ideas / Easy & Beautiful Wall Decor", description: "4 ta eng yaxshi uy bezagi g'oyalari", videoUrl: "https://www.youtube.com/embed/2eziRl0P4g4", icon: "fas fa-hands" },
    { id: "moxir_46", title: "How to make Birthday Card // Handmade easy card Tutorial", description: "Tug'ilgan kun kartochkasi yasash", videoUrl: "https://www.youtube.com/embed/pN1sf7JpObE", icon: "fas fa-hands" },
    { id: "moxir_47", title: "5 Beautiful Paper Flower Wall Hanging - Easy Wall Decoration Ideas", description: "5 chiroyli qog'oz gul devor bezagi", videoUrl: "https://www.youtube.com/embed/E2oD8_0IhYU", icon: "fas fa-hands" },
    { id: "moxir_48", title: "ПОДАРОК для МАМЫ своими руками/ТЮЛЬПАНЫ ко Дню Матери//GIFT FOR MOM DIY", description: "Onaga sovg'a - lola gullari", videoUrl: "https://www.youtube.com/embed/eq6OiDacxiI", icon: "fas fa-hands" },
    { id: "moxir_49", title: "DIY Antistress 3D Pop-up card! How to draw a huge flower", description: "3D pop-up antistress kartochka", videoUrl: "https://www.youtube.com/embed/9ElPQArVWts", icon: "fas fa-hands" },
    { id: "moxir_50", title: "ช่อดอกไม้กระดาษ/paper flowers (หัวใจวาเลนไทน์)", description: "Qog'oz gullar - Valentin yuragi", videoUrl: "https://www.youtube.com/embed/PO3NKsMA13c", icon: "fas fa-hands" },
    { id: "moxir_51", title: "Реалистичная роза из гофрированной бумаги", description: "Gofrirovka qog'ozidan realistik atirgul", videoUrl: "https://www.youtube.com/embed/_NJ9b2JvDK4", icon: "fas fa-hands" },
    { id: "moxir_52", title: "ПОДАРОК на 8 МАРТА за 10 минут", description: "10 daqiqada 8-mart sovg'asi", videoUrl: "https://www.youtube.com/embed/dF5zjaZW7q0", icon: "fas fa-hands" },
    { id: "moxir_53", title: "Ide Kreatif Bunga dari Pita Plastik", description: "Plastik lentalardan gul", videoUrl: "https://www.youtube.com/embed/9hAFtUFtOTI", icon: "fas fa-hands" },
    { id: "moxir_54", title: "DIY МИНИ МАУС и КРАСНЫЕ РОЗЫ", description: "Mini Maus va qizil atirgullar", videoUrl: "https://www.youtube.com/embed/YZoxwFIAMg4", icon: "fas fa-hands" },
    { id: "moxir_55", title: "Beautiful Paper Flower Making | DIY", description: "Chiroyli qog'oz gul yasash", videoUrl: "https://www.youtube.com/embed/8Q-01cBCKIU", icon: "fas fa-hands" },
    { id: "moxir_56", title: "DIY bag from old jeans", description: "Eski jinsidan sumka tikish", videoUrl: "https://www.youtube.com/embed/VGPmCtMb_48", icon: "fas fa-hands" },
    { id: "moxir_57", title: "3D Greeting card / Bouquet of flowers for mom", description: "3D tabriknoma - onaga gul", videoUrl: "https://www.youtube.com/embed/P6BWYQGwiyI", icon: "fas fa-hands" },
    { id: "moxir_58", title: "Открытка на 8 марта", description: "8-mart kartochkasi", videoUrl: "https://www.youtube.com/embed/tY3sHR7-8dI", icon: "fas fa-hands" },
    { id: "moxir_59", title: "10 Craft ideas from jute and cardboard rolls", description: "Jut va karton rulolardan 10 ta hunarmandchilik", videoUrl: "https://www.youtube.com/embed/2Hwbd8o7zaQ", icon: "fas fa-hands" },
    { id: "moxir_60", title: "TOP 10 inexpensive gifts", description: "10 ta arzon sovg'alar", videoUrl: "https://www.youtube.com/embed/AqCxxIiy7Oo", icon: "fas fa-hands" },
    { id: "moxir_61", title: "Hand Embroidery Amazing Trick", description: "Qo'l kashtachilik", videoUrl: "https://www.youtube.com/embed/3xSEc217FA8", icon: "fas fa-hands" },
    { id: "moxir_62", title: "Plastic bottle organizer", description: "Plastik butilkadan organizator", videoUrl: "https://www.youtube.com/embed/p-6_0HZNG1o", icon: "fas fa-hands" },
    { id: "moxir_63", title: "Gifts from sweets on March 8", description: "Shirinliklardan 8-mart sovg'asi", videoUrl: "https://www.youtube.com/embed/o9DfdcNGmBQ", icon: "fas fa-hands" },
    { id: "moxir_64", title: "44 SMART LIFE HACKS", description: "44 ta layfxak", videoUrl: "https://www.youtube.com/embed/yEBTvhPy9Tc", icon: "fas fa-hands" },
    { id: "moxir_65", title: "Букет из конфет", description: "Konfetlardan guldasta", videoUrl: "https://www.youtube.com/embed/qDY002VFM4w", icon: "fas fa-hands" },
    { id: "moxir_66", title: "УКРАШЕНИЯ за 15 минут", description: "15 daqiqada bezaklar", videoUrl: "https://www.youtube.com/embed/eXfEJWP2NEQ", icon: "fas fa-hands" },
    { id: "moxir_67", title: "Kitchen organizer from jars", description: "Bankalardan oshxona organizatori", videoUrl: "https://www.youtube.com/embed/zSiBi5jG1RY", icon: "fas fa-hands" },
    { id: "moxir_68", title: "Best reuse ideas", description: "Eng yaxshi qayta foydalanish", videoUrl: "https://www.youtube.com/embed/YHVNUEjd9zs", icon: "fas fa-hands" },
    { id: "moxir_69", title: "Kanzashi flower from satin ribbon", description: "Atlas lentadan kanzashi gul", videoUrl: "https://www.youtube.com/embed/hZRa-ecVe_c", icon: "fas fa-hands" },
    { id: "moxir_70", title: "DIY Ribbon Flowers", description: "Lentadan gullar", videoUrl: "https://www.youtube.com/embed/ySVxp7_JDL0", icon: "fas fa-hands" },
    { id: "moxir_71", title: "10 Beautiful Pillow Making", description: "10 chiroyli yostiq", videoUrl: "https://www.youtube.com/embed/VebFCWQstHw", icon: "fas fa-hands" },
    { id: "moxir_72", title: "Flower Basket craft", description: "Gul savati", videoUrl: "https://www.youtube.com/embed/4JSuzCob6kw", icon: "fas fa-hands" },
    { id: "moxir_73", title: "Ice cream stick vase", description: "Muzqaymoq tayoqchalaridan guldon", videoUrl: "https://www.youtube.com/embed/AMURG5kmcig", icon: "fas fa-hands" },
    { id: "moxir_74", title: "Bangles flower basket", description: "Bilakuzuk va jundan gul savati", videoUrl: "https://www.youtube.com/embed/ZzXBwS3JvMA", icon: "fas fa-hands" },
    { id: "moxir_75", title: "Glitter foam flowers", description: "Glitter foamdan gullar", videoUrl: "https://www.youtube.com/embed/hUv7v1cIbnc", icon: "fas fa-hands" },
    { id: "moxir_76", title: "Recycle Plastic Bottle Caps", description: "Plastik qopqoqlardan guldon", videoUrl: "https://www.youtube.com/embed/mv9-FovyamY", icon: "fas fa-hands" },
    { id: "moxir_77", title: "2 layer flower arrangement", description: "2 qavatli gul kompozitsiyasi", videoUrl: "https://www.youtube.com/embed/jZVOxfGrhQI", icon: "fas fa-hands" },
    { id: "moxir_78", title: "Ribbon flower with scale", description: "Chizg'ich bilan lenta gul", videoUrl: "https://www.youtube.com/embed/oxziyQxDmhg", icon: "fas fa-hands" },
    { id: "moxir_79", title: "Money flowers", description: "Banknotlardan gullar", videoUrl: "https://www.youtube.com/embed/rGVzWplWrXo", icon: "fas fa-hands" },
    { id: "moxir_80", title: "Rose from straws", description: "Somonchadan atirgul", videoUrl: "https://www.youtube.com/embed/EfYl_-s-wmc", icon: "fas fa-hands" },
    { id: "moxir_81", title: "Pom Pom Chicken", description: "Pom-pom jo'ja", videoUrl: "https://www.youtube.com/embed/3EQzRz-V7uE", icon: "fas fa-hands" },
    { id: "moxir_82", title: "Soap Carving ASMR", description: "Sovun o'ymakorligi", videoUrl: "https://www.youtube.com/embed/Yf5ohFENAjE", icon: "fas fa-hands" },
    { id: "moxir_83", title: "Recycle old scarves", description: "Eski sharflardan hunarmandchilik", videoUrl: "https://www.youtube.com/embed/fsA6OYOL578", icon: "fas fa-hands" },
    { id: "moxir_84", title: "Candy gifts for boys", description: "O'g'il bolalar uchun shirinlik sovg'asi", videoUrl: "https://www.youtube.com/embed/ppnEck1vsLU", icon: "fas fa-hands" },
    { id: "moxir_85", title: "Valentine's Day crafts", description: "Valentin kuni hunarmandchiligi", videoUrl: "https://www.youtube.com/embed/nnlNjz3t554", icon: "fas fa-hands" },
    { id: "moxir_86", title: "Easy Paper Flowers", description: "Oson qog'oz gullar", videoUrl: "https://www.youtube.com/embed/g8IT_D8os5Y", icon: "fas fa-hands" },
    { id: "moxir_87", title: "Aluminum painting", description: "Alyuminiy folgada rasm", videoUrl: "https://www.youtube.com/embed/NfQCSa6tx4Q", icon: "fas fa-hands" },
    { id: "moxir_88", title: "Easy Rose Flower Making", description: "Atirgul yasashning oson usuli", videoUrl: "https://www.youtube.com/embed/Bt_mlm8vT9I", icon: "fas fa-hands" },
    { id: "moxir_89", title: "Don't throw away old shirt", description: "Eski ko'ylakni tashlamang", videoUrl: "https://www.youtube.com/embed/K6DXgoX4peM", icon: "fas fa-hands" },
    { id: "moxir_90", title: "Party life hacks", description: "Ziyofat uchun layfxaklar", videoUrl: "https://www.youtube.com/embed/9Xy1a70awx4", icon: "fas fa-hands" },
    { id: "moxir_91", title: "Cement and egg tray pots", description: "Tsement va tuxum tovoqdan qozonlar", videoUrl: "https://www.youtube.com/embed/9yXD80hW9JM", icon: "fas fa-hands" },
    { id: "moxir_92", title: "Kitchen failures and tips", description: "Oshxona maslahatlari", videoUrl: "https://www.youtube.com/embed/NFXiBOiccAA", icon: "fas fa-hands" },
    { id: "moxir_93", title: "Ice cream stick crafts", description: "Muzqaymoq tayoqchalaridan bezak", videoUrl: "https://www.youtube.com/embed/1e_QEmoDiJ0", icon: "fas fa-hands" },
    { id: "moxir_94", title: "March 8 crafts from hot glue", description: "Issiq elim va qog'ozdan bezak", videoUrl: "https://www.youtube.com/embed/a8SscYvmu-w", icon: "fas fa-hands" },
    { id: "moxir_95", title: "Easy way to make roses", description: "Atirgul yasashning oson usuli", videoUrl: "https://www.youtube.com/embed/InLa82cLCfQ", icon: "fas fa-hands" },
    { id: "moxir_96", title: "Gift box from plastic bottle", description: "Plastik butilkadan sovg'a qutisi", videoUrl: "https://www.youtube.com/embed/Evh1LKzAyZA", icon: "fas fa-hands" },
    { id: "moxir_97", title: "Napkin folding", description: "Salfetka yig'ish usullari", videoUrl: "https://www.youtube.com/embed/R8mGSnmoorY", icon: "fas fa-hands" },
    { id: "moxir_98", title: "Coconut tree from plastic bottle", description: "Plastik butilkadan kokos palmasi", videoUrl: "https://www.youtube.com/embed/IBA0eCO9GRA", icon: "fas fa-hands" },
    { id: "moxir_99", title: "Print your photo in 1 minute", description: "Bir daqiqada surat chop etish", videoUrl: "https://www.youtube.com/embed/nTh10bRJDBA", icon: "fas fa-hands" },
    { id: "moxir_100", title: "Nail polish glass ideas", description: "Lak oynasi bilan g'oyalar", videoUrl: "https://www.youtube.com/embed/JwGRuuccjhI", icon: "fas fa-hands" },
    { id: "moxir_101", title: "Plastic bottle lantern", description: "Plastik butilkadan fonus", videoUrl: "https://www.youtube.com/embed/LBiqjfwLP8I", icon: "fas fa-hands" },
    { id: "moxir_102", title: "Plastic bottle home decor", description: "Plastik butilkadan uy bezagi", videoUrl: "https://www.youtube.com/embed/f65My3pTbSc", icon: "fas fa-hands" },
    { id: "moxir_103", title: "Popsicle stick phone stand", description: "Muzqaymoq tayoqchalaridan telefon ushlagich", videoUrl: "https://www.youtube.com/embed/acsMEICrERY", icon: "fas fa-hands" },
    { id: "moxir_104", title: "Photo frame making", description: "Foto ramka yasash", videoUrl: "https://www.youtube.com/embed/JVjteLIRHPI", icon: "fas fa-hands" },
    { id: "moxir_105", title: "Rice photo frame", description: "Guruchdan foto ramka", videoUrl: "https://www.youtube.com/embed/rteIwbhYpdM", icon: "fas fa-hands" },
    { id: "moxir_106", title: "Cement crafts", description: "Tsement hunarmandchiligi", videoUrl: "https://www.youtube.com/embed/vNvsuUuBvdc", icon: "fas fa-hands" },
    { id: "moxir_107", title: "Can pan making", description: "Bankadan qozon yasash", videoUrl: "https://www.youtube.com/embed/EQufne0G4cI", icon: "fas fa-hands" },
    { id: "moxir_108", title: "Paper cup basket", description: "Qog'oz kubokdan savat", videoUrl: "https://www.youtube.com/embed/d0-SBBuFo00", icon: "fas fa-hands" },
    { id: "moxir_109", title: "Sewing tips and tricks", description: "Tikuvchilik maslahatlari", videoUrl: "https://www.youtube.com/embed/Bgr_jnAqw88", icon: "fas fa-hands" },
    { id: "moxir_110", title: "Pallet bed making", description: "Paltadan karavot yasash", videoUrl: "https://www.youtube.com/embed/i7zslMbXCfY", icon: "fas fa-hands" },
    { id: "moxir_111", title: "Tandir oven making", description: "Tandir o'choq yasash", videoUrl: "https://www.youtube.com/embed/UM4hDqAcBaQ", icon: "fas fa-hands" },
    { id: "moxir_112", title: "Sew a dress in 20 minutes", description: "20 daqiqada ko'ylak tikish", videoUrl: "https://www.youtube.com/embed/7zZ5kPQkgjk", icon: "fas fa-hands" },
    { id: "moxir_113", title: "Easter egg basket", description: "Pasxa tuxum savati", videoUrl: "https://www.youtube.com/embed/H10nARNLwEk", icon: "fas fa-hands" },
    { id: "moxir_114", title: "Palazzo trousers cutting", description: "Palazzo shim kesish", videoUrl: "https://www.youtube.com/embed/gZotCaftKlg", icon: "fas fa-hands" },
    { id: "moxir_115", title: "Shower mat to carpet", description: "Vannaxona tagligidan gilam", videoUrl: "https://www.youtube.com/embed/cf3aOKlOdqA", icon: "fas fa-hands" },
    { id: "moxir_116", title: "Broken plates recycle", description: "Singan tovoqlarni qayta ishlash", videoUrl: "https://www.youtube.com/embed/KHOdAbn13n0", icon: "fas fa-hands" },
    { id: "moxir_117", title: "Pandan leaves folding", description: "Pandan barglaridan gul", videoUrl: "https://www.youtube.com/embed/vqLDljoqKHs", icon: "fas fa-hands" },
    { id: "moxir_118", title: "Sewing trick for beginners", description: "Tikuvchilik sirlari", videoUrl: "https://www.youtube.com/embed/avgTOvTxiYc", icon: "fas fa-hands" },
    { id: "moxir_119", title: "Foil decoration", description: "Folgadan bezak", videoUrl: "https://www.youtube.com/embed/BhTbdspGzSQ", icon: "fas fa-hands" },
    { id: "moxir_120", title: "Cute little dog making", description: "Kichkina kuchuk yasash", videoUrl: "https://www.youtube.com/embed/CkHURDEt0mI", icon: "fas fa-hands" },
    { id: "moxir_121", title: "Sewing hacks", description: "Tikuvchilik layfxaklari", videoUrl: "https://www.youtube.com/embed/9ZNXE4PGl7A", icon: "fas fa-hands" },
    { id: "moxir_122", title: "Plastic bucket ideas", description: "Plastik chelakdan hunarmandchilik", videoUrl: "https://www.youtube.com/embed/GEzY2PJKqSw", icon: "fas fa-hands" },
    { id: "moxir_123", title: "Vertical garden from bottles", description: "Vertikal bog'", videoUrl: "https://www.youtube.com/embed/lz07BPuFOTI", icon: "fas fa-hands" },
    { id: "moxir_124", title: "Satin ribbon reeds flowers", description: "Atlas lentadan qamish gullar", videoUrl: "https://www.youtube.com/embed/-uQflQv8Opk", icon: "fas fa-hands" },
    { id: "moxir_125", title: "Upcycling life hacks", description: "Qayta ishlash layfxaklari", videoUrl: "https://www.youtube.com/embed/fGqfWvm4TnQ", icon: "fas fa-hands" },
    { id: "moxir_126", title: "Grow cucumbers at home", description: "Uyda bodring yetishtirish", videoUrl: "https://www.youtube.com/embed/FqIzBxRqQb4", icon: "fas fa-hands" },
    { id: "moxir_127", title: "New Year ribbon bow", description: "Yangi yil lenta bog'ichi", videoUrl: "https://www.youtube.com/embed/PEVgeu1GLZ8", icon: "fas fa-hands" },
    { id: "moxir_128", title: "Rose from glitter foam", description: "Glitter foamdan atirgul", videoUrl: "https://www.youtube.com/embed/5hJZKmU-86k", icon: "fas fa-hands" },
    { id: "moxir_129", title: "Honey nut halva", description: "Asal yong'oqli halva", videoUrl: "https://www.youtube.com/embed/hbdt8BSDbvw", icon: "fas fa-hands" },
    { id: "moxir_130", title: "Money folding", description: "Pul yig'ish san'ati", videoUrl: "https://www.youtube.com/embed/s0yihWjY_eI", icon: "fas fa-hands" },
    { id: "moxir_131", title: "Plastic bottle planter", description: "Plastik butilkadan gulzor", videoUrl: "https://www.youtube.com/embed/hWNwb8OeUcY", icon: "fas fa-hands" },
    { id: "moxir_132", title: "Culotte trousers sewing", description: "Kulot shim tikish", videoUrl: "https://www.youtube.com/embed/sZIRvmHgq-Y", icon: "fas fa-hands" },
    { id: "moxir_133", title: "Jacket transformation", description: "Ko'ylakni o'zgartirish", videoUrl: "https://www.youtube.com/embed/KsvsqmekfkI", icon: "fas fa-hands" },
    { id: "moxir_134", title: "DIY crown making", description: "Toj yasash", videoUrl: "https://www.youtube.com/embed/bVDRBroQ5pI", icon: "fas fa-hands" },
    { id: "moxir_135", title: "Babynest sewing", description: "Chaqaloq uyasi tikish", videoUrl: "https://www.youtube.com/embed/kU9QYYGkBpU", icon: "fas fa-hands" },
    { id: "moxir_136", title: "Plastic bottle and spoon vase", description: "Plastik butilka va qoshiqdan guldon", videoUrl: "https://www.youtube.com/embed/djq2BqLshV8", icon: "fas fa-hands" },
    { id: "moxir_137", title: "Recycle pants", description: "Shimni qayta ishlash", videoUrl: "https://www.youtube.com/embed/T5i0joPi3KA", icon: "fas fa-hands" },
    { id: "moxir_138", title: "Creative DIYs for beginners", description: "Boshlang'ichlar uchun kreativ DIY", videoUrl: "https://www.youtube.com/embed/dzIMPDraeMM", icon: "fas fa-hands" },
    { id: "moxir_139", title: "Satisfying relaxing video", description: "Tinchlantiruvchi video", videoUrl: "https://www.youtube.com/embed/Wr6A78FDy_E", icon: "fas fa-hands" },
    { id: "moxir_140", title: "Heart garden from bottles", description: "Butilkalardan yurak bog'", videoUrl: "https://www.youtube.com/embed/GFPUjgAFdF4", icon: "fas fa-hands" },
    { id: "moxir_141", title: "Chupa Chups stick hole", description: "Chupa Chups tayoqchasidagi teshik", videoUrl: "https://www.youtube.com/embed/MmCfOrcaxrY", icon: "fas fa-hands" },
    { id: "moxir_142", title: "Resin art necklace", description: "Smola san'ati - marjon", videoUrl: "https://www.youtube.com/embed/px9Lh28oI3I", icon: "fas fa-hands" },
    { id: "moxir_143", title: "Table top fountain", description: "Stol favvorasi", videoUrl: "https://www.youtube.com/embed/HF6eRsbhc4g", icon: "fas fa-hands" },
    { id: "moxir_144", title: "Cheap jewelry DIY", description: "Arzon zargarlik buyumlari", videoUrl: "https://www.youtube.com/embed/BBs308PVHls", icon: "fas fa-hands" },
    { id: "moxir_145", title: "Open lock with match", description: "Gugurt bilan qulf ochish", videoUrl: "https://www.youtube.com/embed/AZ57EyZrwcA", icon: "fas fa-hands" },
    { id: "moxir_146", title: "Hair tools hacks", description: "Soch asboblari layfxaklari", videoUrl: "https://www.youtube.com/embed/A8EbbUHr6sk", icon: "fas fa-hands" },
    { id: "moxir_147", title: "Chair combined with bed", description: "Kreslo-karavot", videoUrl: "https://www.youtube.com/embed/xtR8rdUz_sU", icon: "fas fa-hands" },
    { id: "moxir_148", title: "Parenting hacks", description: "Ota-onalik layfxaklari", videoUrl: "https://www.youtube.com/embed/iCXtG48ID-E", icon: "fas fa-hands" },
    { id: "moxir_149", title: "Wooden car model", description: "Yog'och mashina modeli", videoUrl: "https://www.youtube.com/embed/1BnebcTPoxQ", icon: "fas fa-hands" },
    { id: "moxir_150", title: "DIY cheap basket", description: "Arzon savat yasash", videoUrl: "https://www.youtube.com/embed/W7w36O7NvJ0", icon: "fas fa-hands" },
    { id: "moxir_151", title: "Home storage ideas", description: "Uy saqlash g'oyalari", videoUrl: "https://www.youtube.com/embed/hYD8dpW9eMA", icon: "fas fa-hands" },
    { id: "moxir_152", title: "Home organization", description: "Uyda tartib", videoUrl: "https://www.youtube.com/embed/437KkPt3naQ", icon: "fas fa-hands" },
    { id: "moxir_153", title: "Kitchen gadgets", description: "Oshxona asboblari", videoUrl: "https://www.youtube.com/embed/6lh5J9f7MjI", icon: "fas fa-hands" },
    { id: "moxir_154", title: "Smart kitchen gadgets", description: "Aqlli oshxona asboblari", videoUrl: "https://www.youtube.com/embed/Cqnv2Vc3WZk", icon: "fas fa-hands" },
    { id: "moxir_155", title: "House cleaning vlog", description: "Uy tozalash vlogi", videoUrl: "https://www.youtube.com/embed/nG5E7kk8jRU", icon: "fas fa-hands" },
    { id: "moxir_156", title: "Kitchen cleaning routine", description: "Oshxona tozalash", videoUrl: "https://www.youtube.com/embed/AgRaXlYCyzM", icon: "fas fa-hands" },
    { id: "moxir_157", title: "Desk organization", description: "Stol tartibi", videoUrl: "https://www.youtube.com/embed/RaYyVXoRbS0", icon: "fas fa-hands" },
    { id: "moxir_158", title: "Stained pants upgrade", description: "Dog'li shimni yangilash", videoUrl: "https://www.youtube.com/embed/7klWTaDLF4s", icon: "fas fa-hands" },
    { id: "moxir_159", title: "Korean drama mix", description: "Korea dramasi", videoUrl: "https://www.youtube.com/embed/E6EUj4FXZM8", icon: "fas fa-hands" },
    { id: "moxir_160", title: "Polymer clay miniatures", description: "Polimer loy miniatyuralari", videoUrl: "https://www.youtube.com/embed/FB2qwPz0BRI", icon: "fas fa-hands" },
    { id: "moxir_161", title: "Polymer clay crafts", description: "Polimer loy hunarmandchiligi", videoUrl: "https://www.youtube.com/embed/T72xE71-nSE", icon: "fas fa-hands" },
    { id: "moxir_162", title: "Brick wood stove", description: "G'ishtli pechka", videoUrl: "https://www.youtube.com/embed/DuBJ_X9C0l4", icon: "fas fa-hands" },
    { id: "moxir_163", title: "Booby trap lock", description: "Qopqon qulfi", videoUrl: "https://www.youtube.com/embed/y3cDNR_m8K0", icon: "fas fa-hands" },
    { id: "moxir_164", title: "Sewing tips for beginners", description: "Boshlang'ichlar uchun tikuvchilik", videoUrl: "https://www.youtube.com/embed/Mv4sZLUzZBA", icon: "fas fa-hands" },
    { id: "moxir_165", title: "Pallet dining table", description: "Paltadan ovqat stoli", videoUrl: "https://www.youtube.com/embed/NgeHtvQyFe8", icon: "fas fa-hands" },
    { id: "moxir_166", title: "Galaxy slime", description: "Galaktika slaymi", videoUrl: "https://www.youtube.com/embed/yxBmgW0Ju50", icon: "fas fa-hands" },
    { id: "moxir_167", title: "Wood stove from cement", description: "Tsementdan pechka", videoUrl: "https://www.youtube.com/embed/SJaUDTBaKX4", icon: "fas fa-hands" },
    { id: "moxir_168", title: "Wood crafts", description: "Yog'och hunarmandchiligi", videoUrl: "https://www.youtube.com/embed/ARWlIdJl-Wo", icon: "fas fa-hands" },
    { id: "moxir_169", title: "Epoxy resin crafts", description: "Epoksi smola hunarmandchiligi", videoUrl: "https://www.youtube.com/embed/1YJbDWl7HDc", icon: "fas fa-hands" },
    { id: "moxir_170", title: "Rubber band teddy bear", description: "Rezinkali ayiqcha", videoUrl: "https://www.youtube.com/embed/bDL1reWQ5qA", icon: "fas fa-hands" },
    { id: "moxir_171", title: "Old LV bag upgrade", description: "Eski LV sumkani yangilash", videoUrl: "https://www.youtube.com/embed/yhikvzgtsRs", icon: "fas fa-hands" },
    { id: "moxir_172", title: "DIY jewelry part 2", description: "DIY zargarlik 2-qism", videoUrl: "https://www.youtube.com/embed/MtWARYcX5qY", icon: "fas fa-hands" },
    { id: "moxir_173", title: "Simple rangoli design", description: "Oson rangoli dizayni", videoUrl: "https://www.youtube.com/embed/E6-VuAGNQwQ", icon: "fas fa-hands" },
    { id: "moxir_174", title: "Wood stove and oven", description: "Pechka va pech", videoUrl: "https://www.youtube.com/embed/zn0n8C20EQ8", icon: "fas fa-hands" },
    { id: "moxir_175", title: "3D mural from cement", description: "Tsementdan 3D devor rasmi", videoUrl: "https://www.youtube.com/embed/BxydHCFZX48", icon: "fas fa-hands" },
    { id: "moxir_176", title: "Squid Game flip book", description: "Squid Game flip kitob", videoUrl: "https://www.youtube.com/embed/ju-K48UHnyA", icon: "fas fa-hands" },
    { id: "moxir_177", title: "Hair band flower", description: "Soch turmagi gul", videoUrl: "https://www.youtube.com/embed/T7SJDOjBbG8", icon: "fas fa-hands" },
    { id: "moxir_178", title: "Celine Dion - My Heart Will Go On", description: "Celine Dion qo'shig'i", videoUrl: "https://www.youtube.com/embed/ui5x6_aI-hw", icon: "fas fa-hands" },
    { id: "moxir_179", title: "Smokeless wood stove", description: "Tutunsiz pechka", videoUrl: "https://www.youtube.com/embed/giF2ohDJ7NQ", icon: "fas fa-hands" },
    { id: "moxir_180", title: "Cement flower vase from bottle", description: "Butilkadan tsement guldon", videoUrl: "https://www.youtube.com/embed/-sby0ci2mMw", icon: "fas fa-hands" },
    { id: "moxir_181", title: "Chain ring making", description: "Zanjir uzuk yasash", videoUrl: "https://www.youtube.com/embed/tK8P1tli5Mo", icon: "fas fa-hands" },
    { id: "moxir_182", title: "Clay pottery making", description: "Loydan kulolchilik", videoUrl: "https://www.youtube.com/embed/Prah11JhxGE", icon: "fas fa-hands" },
    { id: "moxir_183", title: "Fix hole in shirt", description: "Ko'ylakdagi teshikni yamash", videoUrl: "https://www.youtube.com/embed/bR22tCluILQ", icon: "fas fa-hands" },
    { id: "moxir_184", title: "Wood stove from sink", description: "Lavabodan pechka", videoUrl: "https://www.youtube.com/embed/vs2mb72A6lc", icon: "fas fa-hands" },
    { id: "moxir_185", title: "Workshop tips and tricks", description: "Ustaxona maslahatlari", videoUrl: "https://www.youtube.com/embed/RRM3jgm556A", icon: "fas fa-hands" },
    { id: "moxir_186", title: "Woodworking corner locking", description: "Yog'och burchak ulash", videoUrl: "https://www.youtube.com/embed/c0IjNlawoCs", icon: "fas fa-hands" },
    { id: "moxir_187", title: "Chicken feeder from bottle", description: "Butilkadan tovuq oziqlantirgich", videoUrl: "https://www.youtube.com/embed/9kUgtUVcncg", icon: "fas fa-hands" },
    { id: "moxir_188", title: "Paperclip heart ring", description: "Qog'oz qisqichdan yurak uzuk", videoUrl: "https://www.youtube.com/embed/rRQYkiV6mZ4", icon: "fas fa-hands" },
    { id: "moxir_189", title: "Functional wood stove", description: "Amaliy pechka", videoUrl: "https://www.youtube.com/embed/O-A2MG9dRLQ", icon: "fas fa-hands" },
    { id: "moxir_190", title: "Cement flower vase", description: "Tsement guldon", videoUrl: "https://www.youtube.com/embed/QG0YzK5oGz4", icon: "fas fa-hands" },
    { id: "moxir_191", title: "Unique Chairs from Reuse Waste Material", description: "Chiqindi materiallardan 10 ta noyob stul", videoUrl: "https://www.youtube.com/embed/mbGFwR6T-kE", icon: "fas fa-hands" }
],
// ===== JAHON MULTFILMLARI (63 ta) - TO'LIQ =====
jahon_multfilmlari: [
    { id: "jahon_1", title: "Qulupnayning Sarguzashtlari (O'zbek Tilida) #multfilm", description: "Qulupnayning qiziqarli sarguzashtlari", videoUrl: "https://www.youtube.com/embed/HvEuQlUIViY", icon: "fas fa-globe" },
    { id: "jahon_2", title: "Sadoqatli Do'stlarim (O'zbek Tilida) #multfilm", description: "Sadoqatli do'stlar haqida multfilm", videoUrl: "https://www.youtube.com/embed/zUhNA4toJ0I", icon: "fas fa-globe" },
    { id: "jahon_3", title: "QIZIQARLI MATEMATIKA (O'zbek Tilida) #multfilm", description: "Bolalar uchun qiziqarli matematika", videoUrl: "https://www.youtube.com/embed/iEursuiMyoU", icon: "fas fa-globe" },
    { id: "jahon_4", title: "Yirtqich Boz Bo'rining Sarguzashtlari (O'zbek Tilida) HD", description: "Yirtqich bo'ri sarguzashtlari", videoUrl: "https://www.youtube.com/embed/Nc6i5Jzyb30", icon: "fas fa-globe" },
    { id: "jahon_5", title: "Aka-Uka Grimm Ertaklari - Gans va Gretel (O'zbek Tilida)", description: "Grimm ertaklari - Gans va Gretel", videoUrl: "https://www.youtube.com/embed/LrWfcpHS4vY", icon: "fas fa-globe" },
    { id: "jahon_6", title: "🍅 Pomidor Do'ppi | Bolalar uchun multfilm | Qismlar to'plami", description: "Pomidor Do'ppi multfilmi to'plami", videoUrl: "https://www.youtube.com/embed/vlMfBnCSDLg", icon: "fas fa-globe" },
    { id: "jahon_7", title: "Mittivoylar Uzbek Tilida|Tarjima Multfilmlar Uzbek Tilida|Smurflar", description: "Mittivoylar (Smurflar) multfilmi", videoUrl: "https://www.youtube.com/embed/5Y-NzcLuRIQ", icon: "fas fa-globe" },
    { id: "jahon_8", title: "QIZALOQ VA QUYONCHALAR (O'zbek tilida)", description: "Qizaloq va quyonchalar", videoUrl: "https://www.youtube.com/embed/LS8133KOa54", icon: "fas fa-globe" },
    { id: "jahon_9", title: "QUNDUZ AMAKINING QISSALARI (multfilm)", description: "Qunduz amakining qissalari", videoUrl: "https://www.youtube.com/embed/ZgA9fFPo8p8", icon: "fas fa-globe" },
    { id: "jahon_10", title: "ONAZAVR| ТАРЖИМА МУЛЬТФИЛЬМ УЗБЕК ТИЛИДА 2023", description: "Onazavr multfilmi o'zbek tilida", videoUrl: "https://www.youtube.com/embed/3aHReuJibeg", icon: "fas fa-globe" },
    { id: "jahon_11", title: "Fiksiklar Barcha qismlar uzbek tilida multfilm", description: "Fiksiklar multfilmi barcha qismlari", videoUrl: "https://www.youtube.com/embed/SkYwG_BXRmw", icon: "fas fa-globe" },
    { id: "jahon_12", title: "IRKIT O‘RDAKCHA MULTFILM uzbek tilida tarjima", description: "Irkit o'rdakcha multfilmi", videoUrl: "https://www.youtube.com/embed/wblHFMUX6EE", icon: "fas fa-globe" },
    { id: "jahon_13", title: "G'aroyib sayohat multfilm uzbek tilida | Mikmik |Talking Tom songs", description: "G'aroyib sayohat multfilmi", videoUrl: "https://www.youtube.com/embed/cND96AbHR1Y", icon: "fas fa-globe" },
    { id: "jahon_14", title: "Anderson Ertaklari Jasur Askarcha Multfilm O'zbek tilida", description: "Anderson ertaklari - Jasur askarcha", videoUrl: "https://www.youtube.com/embed/_ZgDKNPA2L4", icon: "fas fa-globe" },
    { id: "jahon_15", title: "O'rdaklar sarguzashtlari", description: "O'rdaklarning sarguzashtlari", videoUrl: "https://www.youtube.com/embed/3KQA8lZf-3s", icon: "fas fa-globe" },
    { id: "jahon_16", title: "Qoyilmaqom Bartok", description: "Bartok haqida multfilm", videoUrl: "https://www.youtube.com/embed/DtyZ0Cwd2F8", icon: "fas fa-globe" },
    { id: "jahon_17", title: "Sichqonchaning sarguzashtlari O'zbek tilida", description: "Sichqonchaning sarguzashtlari", videoUrl: "https://www.youtube.com/embed/c5olfUwDZyo", icon: "fas fa-globe" },
    { id: "jahon_18", title: "Qarsildoq", description: "Qarsildoq multfilmi", videoUrl: "https://www.youtube.com/embed/XcoB72JjJTA", icon: "fas fa-globe" },
    { id: "jahon_19", title: "Ertaklar olamida", description: "Ertaklar olamida sayohat", videoUrl: "https://www.youtube.com/embed/uYfK9ZrjWZo", icon: "fas fa-globe" },
    { id: "jahon_20", title: "Shirinliklar mamlakati", description: "Shirinliklar mamlakatidagi sarguzashtlar", videoUrl: "https://www.youtube.com/embed/xAj1qyxx3q0", icon: "fas fa-globe" },
    { id: "jahon_21", title: "Bilmasvoyning oyga sayohati", description: "Bilmasvoyning oyga sayohati", videoUrl: "https://www.youtube.com/embed/PGNukrXQB8E", icon: "fas fa-globe" },
    { id: "jahon_22", title: "Ayyor tulki", description: "Ayyor tulki haqida ertak", videoUrl: "https://www.youtube.com/embed/uiUoRbNXHGw", icon: "fas fa-globe" },
    { id: "jahon_23", title: "Zumrad va Qimmat (multfilm)", description: "Zumrad va Qimmat ertagi", videoUrl: "https://www.youtube.com/embed/_xI0RH8CANk", icon: "fas fa-globe" },
    { id: "jahon_24", title: "Shumtakalar - 1 qism", description: "Shumtakalar multfilmi 1-qism", videoUrl: "https://www.youtube.com/embed/-Z1ZbZZz2x0", icon: "fas fa-globe" },
    { id: "jahon_25", title: "Yerni Tutib Turgan Uloqcha Haqida", description: "Yerni tutib turgan uloqcha", videoUrl: "https://www.youtube.com/embed/ex7zLxRSWs4", icon: "fas fa-globe" },
    { id: "jahon_26", title: "Dangasalar Shaharchasi (Sport Telekanali) 1-qism", description: "Dangasalar shaharchasi 1-qism", videoUrl: "https://www.youtube.com/embed/7ydgMKglZJM", icon: "fas fa-globe" },
    { id: "jahon_27", title: "3-2-1 Pingvinlar (Sport Telekanali)#multserial", description: "Pingvinlar haqida multserial", videoUrl: "https://www.youtube.com/embed/ZcGjA2Ve-Ec", icon: "fas fa-globe" },
    { id: "jahon_28", title: "Fazoviy Fudbol (Sport Telekanali)#multserial", description: "Fazoviy futbol", videoUrl: "https://www.youtube.com/embed/qpyKG7I3yJ0", icon: "fas fa-globe" },
    { id: "jahon_29", title: "Garri va Farishtalar (O'zbekiston Telekanali)#multfilm", description: "Garri va farishtalar", videoUrl: "https://www.youtube.com/embed/ah26YdmI57M", icon: "fas fa-globe" },
    { id: "jahon_30", title: "O'rgimchak Zinaning Hikoyalari", description: "O'rgimchak Zinaning hikoyalari", videoUrl: "https://www.youtube.com/embed/sk6a9iGDECU", icon: "fas fa-globe" },
    { id: "jahon_31", title: "Dangasalar Shaharchasi (Sport Telekanali) 2-qism", description: "Dangasalar shaharchasi 2-qism", videoUrl: "https://www.youtube.com/embed/zNd-pexoWpk", icon: "fas fa-globe" },
    { id: "jahon_32", title: "Olamning Yaralishi (O'zbek Multfilm) VHS", description: "Olamning yaralishi haqida", videoUrl: "https://www.youtube.com/embed/xUV08ar2X1A", icon: "fas fa-globe" },
    { id: "jahon_33", title: "MIKKI MAUS UYI (O'zbek Tilida)#multfilm", description: "Mikki Maus uyi", videoUrl: "https://www.youtube.com/embed/lUgn9bgIhfs", icon: "fas fa-globe" },
    { id: "jahon_34", title: "UMID UCHQUNI (O'zbekiston Telekanali)#multfilm", description: "Umid uchquni", videoUrl: "https://www.youtube.com/embed/R1Eegl9Xwqg", icon: "fas fa-globe" },
    { id: "jahon_35", title: "BAHOR NAVOLARI #multfilm", description: "Bahor navolari", videoUrl: "https://www.youtube.com/embed/CCPfVo2l2DM", icon: "fas fa-globe" },
    { id: "jahon_36", title: "TULKI BILAN QUSH (O'zbek Tilida)#multfilm", description: "Tulki bilan qush", videoUrl: "https://www.youtube.com/embed/szBZqkVRN5Y", icon: "fas fa-globe" },
    { id: "jahon_37", title: "FIKRLAR (1983) O'zbek Tilida #multfilm", description: "Fikrlar haqida multfilm", videoUrl: "https://www.youtube.com/embed/_mKvtHoI1bQ", icon: "fas fa-globe" },
    { id: "jahon_38", title: "PARILAR (O'ZBEK TILIDA)#multfilm", description: "Parilar haqida multfilm", videoUrl: "https://www.youtube.com/embed/suPBgtBs02s", icon: "fas fa-globe" },
    { id: "jahon_39", title: "Ajdar nayzasi ! Yangi multfilm Uzbek tilida", description: "Ajdar nayzasi multfilmi", videoUrl: "https://www.youtube.com/embed/KeoerlFiRpQ", icon: "fas fa-globe" },
    { id: "jahon_40", title: "Kartoshkalar va Ajdarho (1-qism)", description: "Kartoshkalar va ajdarho 1-qism", videoUrl: "https://www.youtube.com/embed/eijeTHArc6w", icon: "fas fa-globe" },
    { id: "jahon_41", title: "Ajdar makoni 2 oʻzbek tilida", description: "Ajdar makoni 2-qism", videoUrl: "https://www.youtube.com/embed/oqgNPcqD5dc", icon: "fas fa-globe" },
    { id: "jahon_42", title: "Ajdar makoni 1", description: "Ajdar makoni 1-qism", videoUrl: "https://www.youtube.com/embed/AAj5thDpRvc", icon: "fas fa-globe" },
    { id: "jahon_43", title: "Karlsinning qaytishi eski multfilmlar uzbek tilida", description: "Karlsonning qaytishi", videoUrl: "https://www.youtube.com/embed/ov_-j43sPRg", icon: "fas fa-globe" },
    { id: "jahon_44", title: "Zumrad va Qimmat 1968 (Sehrli Sandiq) FULL HD", description: "Zumrad va Qimmat - Sehrli sandiq", videoUrl: "https://www.youtube.com/embed/kGFEhRrf70c", icon: "fas fa-globe" },
    { id: "jahon_45", title: "JASUR KIYIKCHA (Yoshlar TV dublyaji)", description: "Jasur kiyikcha (Yoshlar TV)", videoUrl: "https://www.youtube.com/embed/-HR2sKiJiG4", icon: "fas fa-globe" },
    { id: "jahon_46", title: "JASUR KIYIKCHA (O'zbekiston TV dublyaji)", description: "Jasur kiyikcha (O'zbekiston TV)", videoUrl: "https://www.youtube.com/embed/4Kx0D2dTgqk", icon: "fas fa-globe" },
    { id: "jahon_47", title: "O'rmonda O'tgan Konsert 1953 (O'zbek Tilida)", description: "O'rmondagi konsert", videoUrl: "https://www.youtube.com/embed/J7e0qA5xUPg", icon: "fas fa-globe" },
    { id: "jahon_48", title: "Qarg'a bilan Tulki 1953", description: "Qarg'a va tulki", videoUrl: "https://www.youtube.com/embed/BSYQrYkAqO4", icon: "fas fa-globe" },
    { id: "jahon_49", title: "Kakku qush va Chug'urchuq (1949)", description: "Kakku qush va chug'urchuq", videoUrl: "https://www.youtube.com/embed/ek0U906F4y8", icon: "fas fa-globe" },
    { id: "jahon_50", title: "KARTOSHKALAR VA AJDARXO - Qaylali Taom", description: "Kartoshkalar va ajdarho - qaylali taom", videoUrl: "https://www.youtube.com/embed/LaKrLS_4R6w", icon: "fas fa-globe" },
    { id: "jahon_51", title: "Quruvchi Tulki (1950)", description: "Quruvchi tulki", videoUrl: "https://www.youtube.com/embed/yS1eBuCg8gc", icon: "fas fa-globe" },
    { id: "jahon_52", title: "KARTOSHKALAR VA AJDARXO - Qasrdagi Sharpalar", description: "Kartoshkalar va ajdarho - qasrdagi sharpalar", videoUrl: "https://www.youtube.com/embed/sDQqqjxCwm0", icon: "fas fa-globe" },
    { id: "jahon_53", title: "KO'R SICHQONNING SARGUZASHTLARI", description: "Ko'r sichqonning sarguzashtlari", videoUrl: "https://www.youtube.com/embed/QPUHSRXiPDo", icon: "fas fa-globe" },
    { id: "jahon_54", title: "KARLSON (O'zbekiston Teleradiokanali)", description: "Karlson multfilmi", videoUrl: "https://www.youtube.com/embed/7r6Cz3JiJTo", icon: "fas fa-globe" },
    { id: "jahon_55", title: "TO'MARIS (O'zbek Multfilm)", description: "Tomaris haqida multfilm", videoUrl: "https://www.youtube.com/embed/MORXHb1HId8", icon: "fas fa-globe" },
    { id: "jahon_56", title: "FARRUH VA ZUMRAD (O'zbek Multfilm)", description: "Farruh va Zumrad", videoUrl: "https://www.youtube.com/embed/tCRGfS8Ubz8", icon: "fas fa-globe" },
    { id: "jahon_57", title: "Farruh va Zumrad", description: "Farruh va Zumrad multfilmi", videoUrl: "https://www.youtube.com/embed/SKMQcCLixNg", icon: "fas fa-globe" },
    { id: "jahon_58", title: "QORA SAROY (O'zbek Multfilm)", description: "Qora saroy", videoUrl: "https://www.youtube.com/embed/ZMQfL9ZrDdg", icon: "fas fa-globe" },
    { id: "jahon_59", title: "SHOH BAHROM VA DILAROM HAQIDA DOSTON", description: "Shoh Bahrom va Dilarom dostoni", videoUrl: "https://www.youtube.com/embed/zZAVAJLPdqg", icon: "fas fa-globe" },
    { id: "jahon_60", title: "SPORT O'YINLARI multfilm", description: "Sport o'yinlari", videoUrl: "https://www.youtube.com/embed/jUaX4IT6c5A", icon: "fas fa-globe" },
    { id: "jahon_61", title: "PING VA PONG SARGUZASHTLARI (O'zbek Tilida)", description: "Ping va Pong sarguzashtlari", videoUrl: "https://www.youtube.com/embed/ns9QjYl17qM", icon: "fas fa-globe" },
    { id: "jahon_62", title: "Chigirtka va Chumolilar (O'zbek Tilida)", description: "Chigirtka va chumolilar", videoUrl: "https://www.youtube.com/embed/hMMeXsogtoU", icon: "fas fa-globe" },
    { id: "jahon_63", title: "BUKRI TOYCHOQ (O'zbek Tilida)#multfilm", description: "Bukri taychoq", videoUrl: "https://www.youtube.com/embed/w6bVuHr0JwQ", icon: "fas fa-globe" }
],
 // ===== MILLIY MULTFILMLAR (26 ta) - TO'LIQ =====
milliy_multfilmlar: [
    { id: "milliy_1", title: "Quyosh yurti pahlavoni (multfilm)", description: "O'zbek milliy multfilmi - Quyosh yurti pahlavoni", videoUrl: "https://www.youtube.com/embed/KhvI4h0tlMs", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_2", title: "To'grivoy bilan Egrivoy (multfilm)", description: "O'zbek milliy multfilmi - To'grivoy bilan Egrivoy", videoUrl: "https://www.youtube.com/embed/KYofXUmAFCo", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_3", title: "Dangasa (multfilm)", description: "O'zbek milliy multfilmi - Dangasa", videoUrl: "https://www.youtube.com/embed/P6cD6vhbtjc", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_4", title: "Dev ila qizaloq (multfilm)", description: "O'zbek milliy multfilmi - Dev ila qizaloq", videoUrl: "https://www.youtube.com/embed/N4PLlqK2QaU", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_5", title: "Uddaburon shogird (multfilm)", description: "O'zbek milliy multfilmi - Uddaburon shogird", videoUrl: "https://www.youtube.com/embed/aZEkG6BPleY", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_6", title: "Sehrli daraxt (multfilm)", description: "O'zbek milliy multfilmi - Sehrli daraxt", videoUrl: "https://www.youtube.com/embed/IR0gAxJe5xQ", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_7", title: "Zo'raki folbin (multfilm)", description: "O'zbek milliy multfilmi - Zo'raki folbin", videoUrl: "https://www.youtube.com/embed/zEyd7cjL1ik", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_8", title: "Ikki qo'shni va Qovun - Mirzabek Xolmedov", description: "O'zbek milliy multfilmi - Ikki qo'shni va Qovun", videoUrl: "https://www.youtube.com/embed/gpDCADSedtQ", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_9", title: "Shiroq haqida afsona (multfilm)", description: "O'zbek milliy multfilmi - Shiroq haqida afsona", videoUrl: "https://www.youtube.com/embed/iasUcay_4zE", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_10", title: "Qizcha va quyonlar", description: "O'zbek milliy multfilmi - Qizcha va quyonlar", videoUrl: "https://www.youtube.com/embed/5O3JeBWt8uQ", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_11", title: "Ur, to'qmoq! (multfilm)", description: "O'zbek milliy multfilmi - Ur, to'qmoq!", videoUrl: "https://www.youtube.com/embed/juBotJOEUUg", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_12", title: "Дайди тути (кейеща)", description: "O'zbek milliy multfilmi - Daydi tuti", videoUrl: "https://www.youtube.com/embed/JhEXgqrBVfU", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_13", title: "Meshkobning baxti (multfilm)", description: "O'zbek milliy multfilmi - Meshkobning baxti", videoUrl: "https://www.youtube.com/embed/joJ7nHPQW34", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_14", title: "Susambil (multfilm)", description: "O'zbek milliy multfilmi - Susambil", videoUrl: "https://www.youtube.com/embed/iCuvmjdUBLE", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_15", title: "G'ildirakli uy (multfilm)", description: "O'zbek milliy multfilmi - G'ildirakli uy", videoUrl: "https://www.youtube.com/embed/r3iJ1y7Ceic", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_16", title: "Фарух и Зумрад 1984 Узбекфильм", description: "O'zbek milliy multfilmi - Farruh va Zumrad", videoUrl: "https://www.youtube.com/embed/YElHKdUhO_8", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_17", title: "Taqa (multfilm)", description: "O'zbek milliy multfilmi - Taqa", videoUrl: "https://www.youtube.com/embed/iwTrAQuJexQ", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_18", title: "Oq bo'taloq (multfilm)", description: "O'zbek milliy multfilmi - Oq bo'taloq", videoUrl: "https://www.youtube.com/embed/XeE1A9_d-F8", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_19", title: "Semurg' baxt qushi (multfilm)", description: "O'zbek milliy multfilmi - Semurg' baxt qushi", videoUrl: "https://www.youtube.com/embed/IE4n4_2SdKU", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_20", title: "Irkitvoy va Kirketjon (multfilm)", description: "O'zbek milliy multfilmi - Irkitvoy va Kirketjon", videoUrl: "https://www.youtube.com/embed/AlacRS4mOas", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_21", title: "Lochin ovi (multfilm)", description: "O'zbek milliy multfilmi - Lochin ovi", videoUrl: "https://www.youtube.com/embed/G6wvvpNQnl8", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_22", title: "Alpomish (multfilm)", description: "O'zbek milliy multfilmi - Alpomish", videoUrl: "https://www.youtube.com/embed/OC_nGD_ftXc", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_23", title: "Yanchar quyon (multfilm)", description: "O'zbek milliy multfilmi - Yanchar quyon", videoUrl: "https://www.youtube.com/embed/Tj11L94phkk", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_24", title: "Suvni qaytargan bolalar (multfilm)", description: "O'zbek milliy multfilmi - Suvni qaytargan bolalar", videoUrl: "https://www.youtube.com/embed/ZSV01DphWnU", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_25", title: "Chiroq ko'targan mushuk (multfilm)", description: "O'zbek milliy multfilmi - Chiroq ko'targan mushuk", videoUrl: "https://www.youtube.com/embed/JsR41lNz3hI", icon: "fas fa-flag-uzbekistan" },
    { id: "milliy_26", title: "АЛВАСТИЖОН МУЛЬТФИЛЬМ УЗБЕК ТИЛИДА", description: "O'zbek milliy multfilmi - Alvastijon", videoUrl: "https://www.youtube.com/embed/zGg_LSNg7Zo", icon: "fas fa-flag-uzbekistan" }
],
};

// ============================================
// KURS STRUKTURASI
// ============================================
// ============================================
// KURS STRUKTURASI
// ============================================

const COURSES_STRUCTURE = {
    frontend: {
        id: "frontend", icon: "fas fa-code", name: "Frontend dasturlash",
        modules: [
            { id: "html5", name: " HTML5", icon: "fab fa-html5", lessons: "html5", count: 26 },
            { id: "css3", name: " CSS3", icon: "fab fa-css3-alt", lessons: "css3", count: 63 },
            { id: "sass", name: " SASS/SCSS", icon: "fab fa-sass", lessons: "sass", count: 18 },
            { id: "js_asoslari", name: " JS Asoslari", icon: "fab fa-js", lessons: "js_asoslari", count: 30 },
            { id: "js_toliq", name: " JavaScript To'liq", icon: "fab fa-js", lessons: "js_toliq", count: 29 },
            { id: "react", name: " React JS", icon: "fab fa-react", lessons: "react", count: 1, isSpecial: true, specialType: "react" }
        ]
    },
    ingliz: { id: "ingliz", icon: "fas fa-language", name: " Ingliz tili", modules: [{ id: "ingliz_tili", name: " To'liq kurs", icon: "fas fa-language", lessons: "ingliz_tili", count: 180 }] },
    nemis: { id: "nemis", icon: "fas fa-language", name: " Nemis tili", modules: [{ id: "nemis_tili", name: "📚 To'liq kurs", icon: "fas fa-language", lessons: "nemis_tili", count: 71 }] },
    koreys: { id: "koreys", icon: "fas fa-language", name: " Koreys tili", modules: [{ id: "koreys_tili", name: "📚 To'liq kurs", icon: "fas fa-language", lessons: "koreys_tili", count: 126 }] },
    dizayn: { id: "dizayn", icon: "fas fa-palette", name: " Grafik dizayn", modules: [{ id: "grafik_dizayn", name: "🎨 To'liq kurs", icon: "fas fa-palette", lessons: "grafik_dizayn", count: 57 }] },
    // COURSES_STRUCTURE ichidagi alifbo qismi
alifbo: {
    id: "alifbo",
    icon: "fas fa-child",
    name: " Alifbo (5-7 yosh bolalar uchun)",
    modules: [
        {
            id: "alifbo",
            name: " Bek va Lola bilan alifbo",
            icon: "fas fa-apple-alt",
            lessons: "alifbo",
            count: 1   // Muhim: 26 dan 1 ga o‘zgartirildi
        }
    ]
},
qiziqarli: {
    id: "qiziqarli",
    icon: "fas fa-smile",
    name: " Qiziqarli kurs",
    modules: [
        { id: "moxir_qollar", name: " Moxir qo'llar", icon: "fas fa-hands", lessons: "moxir_qollar", count: 191 },
        { id: "jahon_multfilmlari", name: " Jahon multfilmlari", icon: "fas fa-globe", lessons: "jahon_multfilmlari", count: 63 },
        { id: "milliy_multfilmlar", name: "🇺🇿 Milliy multfilmlar", icon: "fas fa-flag-uzbekistan", lessons: "milliy_multfilmlar", count: 26 }
    ]
}

};

const FUN_STRUCTURE = {
    moxir: { id: "moxir", name: " Moxir qo'llar", icon: "fas fa-hands", lessons: "moxir_qollar", count: 191 },
    jahon: { id: "jahon", name: " Jahon multfilmlari", icon: "fas fa-globe", lessons: "jahon_multfilmlari", count: 63 },
    milliy: { id: "milliy", name: " Milliy multfilmlar", icon: "fas fa-flag-uzbekistan", lessons: "milliy_multfilmlar", count: 26 }
};

const COURSES_LIST = [
    { id: "frontend", name: " Frontend dasturlash", icon: "fas fa-code" },
    { id: "ingliz", name: " Ingliz tili", icon: "fas fa-language" },
    { id: "nemis", name: "Nemis tili", icon: "fas fa-language" },
    { id: "koreys", name: " Koreys tili", icon: "fas fa-language" },
    { id: "dizayn", name: " Grafik dizayn", icon: "fas fa-palette" },
    { id: "alifbo", name: "  Uzbek Alifbo 5-7 yoshgacham ", icon: "fas fa-child" },
    // ✅ YANGI QIZIQARLI KURS
    { id: "qiziqarli", name: " Qiziqarli kurs", icon: "fas fa-smile" }
];


// ============================================
// FUNKSIYALAR
// ============================================

function createCoursePanel(courseId) {
    const course = COURSES_STRUCTURE[courseId];
    if (!course) return null;
    
    const panel = document.createElement('div');
    panel.className = 'course-panel';
    panel.id = `${courseId}-panel`;
    panel.style.display = 'none';
    
    const header = document.createElement('div');
    header.className = 'panel-header';
    header.innerHTML = `<h3><i class="${course.icon}"></i> ${course.name}</h3><button class="close-course-btn" data-panel="${courseId}"><i class="fas fa-times"></i></button>`;
    
    const modulesMenu = document.createElement('div');
    modulesMenu.className = 'modules-menu';
    
    const topicsContainer = document.createElement('div');
    topicsContainer.className = 'topics-container';
    topicsContainer.style.display = 'none';
    
    const videosContainer = document.createElement('div');
    videosContainer.className = 'videos-container';
    videosContainer.style.display = 'none';
    
    const videosGrid = document.createElement('div');
    videosGrid.className = 'videos-grid';
    
    const backBtn = document.createElement('button');
    backBtn.className = 'back-btn';
    backBtn.innerHTML = '<i class="fas fa-arrow-left"></i> Orqaga';
    backBtn.onclick = () => {
        if (videosContainer.style.display === 'flex') {
            videosContainer.style.display = 'none';
            topicsContainer.style.display = 'block';
            modulesMenu.style.display = 'none';
        } else if (topicsContainer.style.display === 'block') {
            topicsContainer.style.display = 'none';
            modulesMenu.style.display = 'flex';
        } else {
            panel.style.display = 'none';
        }
    };
    
    course.modules.forEach(module => {
        const moduleBtn = document.createElement('div');
        moduleBtn.className = 'module-btn';
        moduleBtn.innerHTML = `<i class="${module.icon}"></i> ${module.name} (${module.count} dars)`;
        moduleBtn.onclick = () => {
            modulesMenu.style.display = 'none';
            topicsContainer.style.display = 'block';
            videosContainer.style.display = 'none';
            topicsContainer.innerHTML = `<h4 style="padding:1rem;color:#10b981"><i class="${module.icon}"></i> ${module.name}</h4><div class="topics-menu" id="topicsMenu-${module.id}"></div>`;
            const topicsMenu = topicsContainer.querySelector('.topics-menu');
            const lessons = LESSONS_DATA[module.lessons] || [];
            lessons.forEach(lesson => {
                const topicBtn = document.createElement('div');
                topicBtn.className = 'topic-btn';
                topicBtn.innerHTML = `<i class="${lesson.icon}"></i> ${lesson.title}`;
                topicBtn.onclick = () => {
                    topicsContainer.style.display = 'none';
                    videosContainer.style.display = 'flex';
                    videosGrid.innerHTML = `<div class="video-card"><iframe src="${lesson.videoUrl}" allowfullscreen></iframe><div class="video-title"><i class="${lesson.icon}"></i> ${lesson.title}</div><div class="video-description">${lesson.description}</div></div>`;
                };
                topicsMenu.appendChild(topicBtn);
            });
            const back = backBtn.cloneNode(true);
            back.onclick = () => { topicsContainer.style.display = 'none'; modulesMenu.style.display = 'flex'; };
            topicsContainer.appendChild(back);
        };
        modulesMenu.appendChild(moduleBtn);
    });
    
    videosContainer.appendChild(videosGrid);
    const vBack = backBtn.cloneNode(true);
    vBack.onclick = () => { videosContainer.style.display = 'none'; topicsContainer.style.display = 'block'; };
    videosContainer.appendChild(vBack);
    
    panel.appendChild(header);
    panel.appendChild(modulesMenu);
    panel.appendChild(topicsContainer);
    panel.appendChild(videosContainer);
    return panel;
}

function createFunPanel(categoryId) {
    const cat = FUN_STRUCTURE[categoryId];
    if (!cat) return null;
    const panel = document.createElement('div');
    panel.className = 'course-panel';
    panel.id = `${categoryId}-panel`;
    panel.style.display = 'none';
    panel.innerHTML = `<div class="panel-header"><h3><i class="${cat.icon}"></i> ${cat.name} (${cat.count})</h3><button class="close-fun-btn"><i class="fas fa-times"></i></button></div><div class="videos-grid" id="funVideos-${categoryId}"></div><button class="back-btn" style="margin:1rem"><i class="fas fa-arrow-left"></i> Orqaga</button>`;
    const grid = panel.querySelector('.videos-grid');
    const lessons = LESSONS_DATA[cat.lessons] || [];
    lessons.forEach(l => {
        grid.innerHTML += `<div class="video-card"><iframe src="${l.videoUrl}" allowfullscreen></iframe><div class="video-title"><i class="${l.icon}"></i> ${l.title}</div><div class="video-description">${l.description}</div></div>`;
    });
    panel.querySelector('.back-btn').onclick = () => panel.style.display = 'none';
    panel.querySelector('.close-fun-btn').onclick = () => panel.style.display = 'none';
    return panel;
}

function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    COURSES_LIST.forEach(c => {
        grid.innerHTML += `<div class="course-card"><div class="course-icon"><i class="${c.icon}"></i></div><h3>${c.name}</h3><button class="view-btn" data-course="${c.id}">Ko‘rish <i class="fas fa-arrow-right"></i></button></div>`;
    });
    const container = document.getElementById('coursePanelContainer');
    container.innerHTML = '';
    COURSES_LIST.forEach(c => { const p = createCoursePanel(c.id); if(p) container.appendChild(p); });
    document.querySelectorAll('.view-btn[data-course]').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('#coursePanelContainer .course-panel').forEach(p => p.style.display = 'none');
            const p = document.getElementById(`${btn.dataset.course}-panel`);
            if(p) { p.style.display = 'block'; const mm = p.querySelector('.modules-menu'); if(mm) mm.style.display = 'flex'; }
        };
    });
}

function renderFun() {
    const grid = document.getElementById('funGrid');
    if (!grid) return;
    grid.innerHTML = '';
    FUN_LIST.forEach(c => {
        grid.innerHTML += `<div class="fun-card"><div class="fun-icon"><i class="${c.icon}"></i></div><h3>${c.name}</h3><button class="view-btn" data-fun="${c.id}">Ochish <i class="fas fa-arrow-right"></i></button></div>`;
    });
    const container = document.getElementById('funPanelContainer');
    container.innerHTML = '';
    FUN_LIST.forEach(c => { const p = createFunPanel(c.id); if(p) container.appendChild(p); });
    document.querySelectorAll('.view-btn[data-fun]').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('#funPanelContainer .course-panel').forEach(p => p.style.display = 'none');
            const p = document.getElementById(`${btn.dataset.fun}-panel`);
            if(p) p.style.display = 'block';
        };
    });
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
    document.getElementById(`${pageId}-page`).classList.add('active-page');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`.nav-link[data-page="${pageId}"]`).classList.add('active');
    if (pageId === 'courses') renderCourses();
    if (pageId === 'fun') renderFun();
}

function initTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
        document.body.classList.add('light-mode');
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-moon"></i> Tun rejimi';
    } else {
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-sun"></i> Kun rejimi';
    }
}
function toggleTheme() {
    if (document.body.classList.contains('light-mode')) {
        document.body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-sun"></i> Kun rejimi';
    } else {
        document.body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-moon"></i> Tun rejimi';
    }
}

document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', e => { e.preventDefault(); showPage(l.dataset.page); }));
document.getElementById('exploreBtn')?.addEventListener('click', () => showPage('courses'));
document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
document.addEventListener('click', e => {
    if (e.target.closest('.close-course-btn') || e.target.closest('.close-fun-btn')) {
        e.target.closest('.course-panel').style.display = 'none';
    }
});
document.getElementById('mobileMenu')?.addEventListener('click', () => document.querySelector('.nav-links').classList.toggle('show'));

initTheme();
showPage('home');