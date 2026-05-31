// Nykaa Clone - JavaScript File

// Sample product data (in real app, this would come from database)
const products = [
    { id: 1, name: 'Lakme Matte Lipstick', price: 450, image: 'https://images.openai.com/static-rsc-4/LbmCgXcL4UL-JOvZuzMnyBHKX99uOB3xb19cC0FIfr01utFISOmgA_bjEhkDZT7VpUBeV62IJVhcqq_d0zfbeB-E5sI5HBRLJ7nktDa7_hDBFpPJIMmM50HFjJprXEH5avBQCyPnNMkJgdTsbgoX_uD_jRE7MSJkhGVN0bu_JIdUxXet8DmvDCHsHVirHklU?purpose=fullsize', category: 'Makeup', description: 'Long-lasting matte finish lipstick' },
    { id: 2, name: 'Neutrogena Face Wash', price: 350, image: 'https://images.openai.com/static-rsc-4/gaUi0KksJQiOCpANB_FTxJr2UK3aMeQKfV8JUl-PNfiM2xdc75xgv_6zMqvzqDCTHkodF8u0pcdLCzw9UgZKyITGnEz_W7lUr88rL8whnlMVm4KaFsYfybE6eJPc2BEzJvNY2vqlOrs5J3jciIf5As8PS_CblZd8gNRfEDVOKMGXb50uhEhuKJC14PTTFeBj?purpose=fullsize', category: 'Skincare', description: 'Gentle face wash for daily use' },
    { id: 3, name: 'Maybelline Foundation', price: 550, image: 'https://images.openai.com/static-rsc-4/o0pUSzfgd2VthfuPcebroOi6lMe9TBSQnOg2IWjxXVX9EPJDgUXF4ds-H_rKYQvoTqnh_rshjG39O9CwM443RJxJf1USQ0-X_pxrEobBgnJaR_CjITJQg7BKm-xD_GZuLnns5qVWIw_OSc9b6dDS593cOYrDAixaPYEeXSNSelCy5hv_J9WUu65mLWDfMxoA?purpose=fullsize', category: 'Makeup', description: 'Medium coverage foundation' },
    { id: 4, name: 'Lotus Sunscreen', price: 400, image: 'https://images.openai.com/static-rsc-4/i96d5ExDVayTtXesNg29Kd0Ys-N0BsAeHjYh1VwflxemzfegyfsYmg_e5MEXopDjsMkQ5Ywr3yE5aFLemzwOXuy15izdzBuXs2c2-k5TnVuWiM0DyHHISGFBdVxMDNDyTaAh6lojqz6lXdu-cOmEdevgfPlgjhlKiDgjwSCjR92Ivk3IENLLaEts34tjwoi2?purpose=fullsize', category: 'Skincare', description: 'SPF 50+ sunscreen' },
    { id: 5, name: 'Fogg Perfume', price: 300, image: 'https://images.openai.com/static-rsc-4/LIIXtWHZYK9u-FpoS-sQjfuk2MYFrRZBVY3SDPptjNnYwKnFzhFrKvTNecxPQ5J5BeEjfA80WM069iG0CRyF34LPUdgsDx9A1GaRcmQTPtCOS5pBf0SFWqrpzRiqLxRtTeu2uvwOTOvrpvViX-ZuYYDOq5pII_zmHcTW2bVU3MsisvpEVa0EgTv6sklAH_Hh?purpose=fullsize', category: 'Fragrance', description: 'Long-lasting refreshing fragrance' },
    { id: 6, name: 'Dove Shampoo', price: 280, image: 'https://images.openai.com/static-rsc-4/fXxdyCAoWv64SdnXpUcuqCMcqIHFhTi3uT4CK1GQnXyOGl310xphn-LV9aTGXlQurrHOYv9nVGEuCcRofeT7NA0C8wB2_0yO5TT7gIbrw2NsRISB5S73IXJlF9-VYzBVpgwEu4-cCEXhjUCoblf5gJxZmncYxR8Dja9n3T53ZZO6mzY27G32EcdflejLbIn7?purpose=fullsize', category: 'Hair Care', description: 'Moisturizing shampoo' },
    { id: 7, name: 'Lakme Kajal', price: 200, image: 'https://images.openai.com/static-rsc-4/R7kfLM6eQEfj6l3y3KNp7t9u_0kmBc8f5gTHuYCifOnktLdyM4gxPexjTc8nRk4inzZSz5ExUPucIyCOiRMwKWKE9mxEo4iDGHPUBAEWqBY1WNa5dk2ZvtOC71zDq_WGUfgEmif-Uzl-fhbxNL6pM9irDC3W8BwA2hlLAIPjb1ZaG7pQjmaTXXYtCK2_8mq6?purpose=fullsize', category: 'Makeup', description: 'Deep black kajal' },
    { id: 8, name: 'Himalaya Face Cream', price: 320, image: 'https://images.openai.com/static-rsc-4/C1JL6fjzRBHqCBTv259_NlYqI9W6lrJr0k16lM1_jkRLNRgfm6UTXsMGjUOBBdbPM6SptNj_23QV0aB3SXS4qLg8poYzjwrkqnVWuewuZEqasc9MIdcnl0Jgu1KLHu91BQQTYARv82pdG__OzyxyA4oacHTHAG111d69bOQInCxoUb1IIsWp6LGySvs01gGd?purpose=fullsize', category: 'Skincare', description: 'Nourishing face cream' },
    { id: 9, name: 'Tresemme Hair Serum', price: 380, image: 'https://images.openai.com/static-rsc-4/SSeRYAk_29iJ6uC4PRAcN62y6B3q1KbXQ0ZhV4xjgU3DZ-ppZcUEwfnOKZ3V3AxRiiFjks8ZA4i0FXvJi9iH_yrlfOHjdOzmkGYUfLtAYG3mV0hdfaraP-4k3_-MODXYKI0_jnFjgdhUuHmbMuawbT63DFHHuCCTYfRSeWmkq73ZQuPucQXR_MYxHA35WTWc?purpose=fullsize', category: 'Hair Care', description: 'Smoothing hair serum' },
    { id: 10, name: 'Colorbar Eyeshadow', price: 650, image: 'https://images.openai.com/static-rsc-4/cJuQTlyzsbJtRL4UFYiTf7jH-reoswR3MkkDHfL41IFt1wK0BHXUesAmnqfiOXbFXc_4BrUDQ0A-CQgkGHwXNH3lQ73CesgrylorvXDv4nDvI1VW7zSyvemJtVPVCXlUFV0XVNGcIOO1BuOp6ICOkQLL3Vtj1oaDv9XjpNMQD5KOfImKxicWsg1B6ho1qmzS?purpose=fullsize', category: 'Makeup', description: 'Versatile eyeshadow palette' },
    { id: 11, name: 'MAC Ruby Woo Lipstick', price: 950, image: 'https://images.openai.com/static-rsc-4/jPoW9kZ8Z41Zx0J2euWJ5Gw_UJbtJnKqa6MTIGNGrfwp-QIYCM6FavYNZNuIBgk8ZHTZaOIoshsEqeepps00_B5cDgISNWRZ6rG1uuuM7nBUu8fGXjjVkOSCPLz61YtsloL2lTUNs05qk5BhFQlqZA84cw_8nrligFxaNepPRVuvzweQDhyL1PfvGT-Ko6-G?purpose=fullsize', category: 'Makeup', description: 'Classic retro matte lipstick' },
    { id: 12, name: 'Cetaphil Moisturizer', price: 450, image: 'https://images.openai.com/static-rsc-4/MXPtqlIOZRW5cjgJLjy9xS9sGw4S_xYgkgCHdA5N4RKm5vRSpMwSkUMjj966-91MJf4ny-Bk5t383BLhBxW3L5DTWa2wIEjoybrWJOm7Zki35mNH80Wk_46LeG9tv3ppujFSU4UlEQU_mmy6A72P-gldC1mQJ9SYYjWZ4GNpwtuqUddvkgDVpf5oj-us6hwD?purpose=fullsize', category: 'Skincare', description: 'Gentle daily moisturizer' },
    { id: 13, name: 'L\'Oreal Paris Hair Color', price: 350, image: 'https://images.openai.com/static-rsc-4/pbu1znQqtj67jQfLj4jO1UKlOKoUJdEw0afPRv80KqP34Y5xJU3TOO3Ag0cCBOzZJIDv8BIy4FHe5y5aRYPpCRhXaqQKOBr6OMPvHwZQ1QCgp1TwuNUUfLUQ6cyHm7fqiLiMrtQ6cFTbH66cBIRL-toUv_DiLF_OTOOYsAeZagystXZS6B-pzg1XPRUhnRGA?purpose=fullsize', category: 'Hair Care', description: 'Ammonia-free hair color' },
    { id: 14, name: 'Nivea Body Lotion', price: 250, image: 'https://images.openai.com/static-rsc-4/1qr7H2wBsxa4VgF50_XMD861kLNR6Hk-PH06SdDTEJ1Db1sIkP57EvZaic3go69yWySStz80UQbru7tanOFLH55cGfRwyTpckWHzjNxxo_jdHPgzYJhtcgve5QEYIgWh9NyLvZhsracTnh1q7LI9lqEUB7pINaSZRAh46BDeBx-6p1yJSLFucX-NBFEKtWSJ?purpose=fullsize', category: 'Skincare', description: 'Deep moisture serum body lotion' },
    { id: 15, name: 'Revlon Compact Powder', price: 420, image: 'https://images.openai.com/static-rsc-4/w2LuoJKLO-1bnf7AjwKaoJgz273QB7DXTiwuSly31BIhVSQrKmT419hIuEIj60dptj0moeVhuOVKOfguCDNMMC_Suv_2sQI2ZlFxcs0MPxgY-kmqt6R1Kj0w6ILAoQLv-HmsxPUrLmt3xplOnameqEGSwo0tPTwTqcNDO5Qzrld1XHFo0pZK67Zxt7R1arl-?purpose=fullsize', category: 'Makeup', description: 'Touch and glow compact powder' },
    { id: 16, name: 'Ponds Face Wash', price: 180, image: 'https://images.openai.com/static-rsc-4/SZy-rfdg06oHF16Da4a4-2o1K7qAwN8vnsY7mywRpCgvB4AoXMuCw-izAopz7rzFazpzrHdz_LKopIB2A1BHp2wDeHVFIQSbfUUHEK6zPW7k17ETDw8lGeSbirTAZJ7QJYX9zv-Abv2foRVt7IKEaZ-AXonKDEi6OvS-reb0mutHdA9g4wVjrUpHdLTr-HXP?purpose=fullsize', category: 'Skincare', description: 'Pimple clear face wash' },
    { id: 17, name: 'Park Avenue Perfume', price: 450, image: 'https://images.openai.com/static-rsc-4/c2kUiqpyMqbVEYow8nGwShfiWgmV-hUFNJ567Bgv1IKqidbqyDu0XLkmWIuSGy48lg8Q33_rQrKpit7MoOjd6s5IuKg1l5lBR1Y_sL45FufgY-QHNtOzpFcLZJGCfizpokVp4LX7mwMabvsepX0LomkXauUljbqUC_tUSIxMRcj0ksmNyKNPWvmsyeuSOM4y?purpose=fullsize', category: 'Fragrance', description: 'Signature perfume for men' },
    { id: 18, name: 'Garnier Fructis Shampoo', price: 220, image: 'https://images.openai.com/static-rsc-4/0dXtjj3mh98dQzdDa1R_tZUq5rN70gT1fXyrZGZVAKGtyW51mof59VK-O6wETuZQSDgiXLQ9A9NWpRnSbabQD99t4c1zm0Vw9bypmQ45Z4iZ2gEkmHQRlnSrq6UhfjgMjtaYHe-UFt7dEhMeomUDpJvFXsbFlOs60X495cqKPF0StKKzAWtU0-dxU_Ed8MEE?purpose=fullsize', category: 'Hair Care', description: 'Strengthening shampoo' },
    { id: 19, name: 'Maybelline Mascara', price: 380, image: 'https://images.openai.com/static-rsc-4/Ffu9l5qpNCBupXlfC-nRZ6nJxCKInlQyugU23WwG-v7lqtfG1WlmjOGvh-xMfsWyoX219Rn0gPrBDTi7f8EuKkY8rVcTYvpVCX0WwrRJjWlfgEa1KqQpKDstB1oA9IxE71sgSjjuL2bo9p6YhgOM3-lw4553vjwGxcb68rBQIY8T-N21MipCsgolVRqoSNis?purpose=fullsize', category: 'Makeup', description: 'Volume express mascara' },
    { id: 20, name: 'VLCC Rose Water', price: 150, image: 'https://images.openai.com/static-rsc-4/86hLigcyuX0ab_CNomasIwj5cuFLqJWoYdTJq36vXv7W9bIy3b8KT0IDZoyAxxe9sT9VwD7nIRJX97EXutjLcNT7Yma2Evuwc8IVNmJGrpiiaIIZgaRLeIkGIhJ_T6r0EBN64JWPARns7xm3jqhEs58YUGOKE1BcQIjAZSZ2XMtwHr4gZ_OJl6_E3RW3rPgp?purpose=fullsize', category: 'Skincare', description: '100% natural rose water toner' },
    { id: 21, name: 'Wella Conditioner', price: 290, image: 'https://images.openai.com/static-rsc-4/CPg6fzYzYe02PgxnD4HmMVaE4ptWK8_tIC6CmH8_miJFGbomN0rHxFbvOCZl922PwTS5eSR-DzvVbbWFpTsaW5aupF1TZZUagK1g5A-zhf_xkixZMTdHXfedgIpVGt93uHdnSKUc8eOacliIlzDpnmMffW2ki3lTifzJIEvJBElfLjnL6qV5UYe8_727uQgY?purpose=fullsize', category: 'Hair Care', description: 'Professional hair conditioner' },
    { id: 22, name: 'Sugar Matte Lipstick', price: 499, image: 'https://images.openai.com/static-rsc-4/e4JIz8JS5Secvnu27Efobnh5mfn22LPQNLZIjx1Ciou4mOkQ3Ai6EHX4aadnPWXNFO7Z0oj3xAtbbn09iPUcI0PCE8L7szKdvmIFl5Gijdo_2muhYRtAJuVqFxy5usERMYpiBBAYMfNVOLyESzH2buz7SFYZsKAB_dU-bqHNRt-NJTJ3VkUEOmADY1Sv00CF?purpose=fullsize', category: 'Makeup', description: 'Matte as hell crayon lipstick' },
    { id: 23, name: 'Aloe Vera Gel', price: 199, image: 'https://images.openai.com/static-rsc-4/4UndNFducewWxxF6OHqh2Y5Q7fvM3sLVuDIplI8sOt-ak5IVCwpl-mhWRuM19YV08tFzw0FMFqv3wz4xxm3kkEDNEiOpl1fHQr0xb5KqRbS6aOvOvt86ugvY6C3T3K9KWN2mQaZnmWDIbVP8ePZvL1UYtM9z9x7Xr95vy-nounDOGL3b9ROrq9faTLVUyRnp?purpose=fullsize', category: 'Skincare', description: '99% pure aloe vera gel' },
    { id: 24, name: 'Bath & Body Works Body Mist', price: 650, image: 'https://images.openai.com/static-rsc-4/m3ID8AMfj47IY3_4fyB9H5KXMTGFp_2icQVVbAtfb9CxNjNXWYKfDL8O7-v0MsV86QuZtE7e7k750wBwCqLlUo6FE41mX0QnBeOiKuF3Jku4smQP44igxrxJqm3Q84omJuhYWNZDMoKqs2CxSysk6h6ID9g2-lLlZQ2XsfUCR5w4DO7dRvbfIXNeX4oaKz0m?purpose=fullsize', category: 'Fragrance', description: 'Fine fragrance mist' },
    { id: 25, name: 'Clinique Blush', price: 1200, image: 'https://images.openai.com/static-rsc-4/ade4HdzmgIoOuQied9D7jm0oPbZeFQeZbXS_dEjRoCpctp0siBIdWExPAFouLN-XsaPHzdg7TzFfueFIo5-PlJpfHNvZqDESQh03L-4kXR-3sp1980-l2ggkgjsMD140yM4L2rsEEcw_wrP3vZzjVNXlI8CsLpp3ZPAx2_4W1xwg67AgWQsS2Apx4Y8J_MZ6?purpose=fullsize', category: 'Makeup', description: 'Cheek pop blush' },
    { id: 26, name: 'Forest Essentials Face Wash', price: 575, image: 'https://images.openai.com/static-rsc-4/qLL5EHojz5-y4cihSuK2HMFOqpCQEY-FVViA_DFO6LhP6hnOERRN0O4aDzN68ozHNxIg9uhMWdJubUeUrMJzreyn09BqOybAGZTkDW5CAOJC-hVyKV2cEiAgq--8tB3WAjYL3zHkSFTCgF4alladyHRoskN0M3jjiDPsGhiszLfpybUT1_5iNpHV7yb5RS52?purpose=fullsize', category: 'Skincare', description: 'Delicate facial cleanser' },
    { id: 27, name: 'Schwarzkopf Hair Mask', price: 450, image: 'https://images.openai.com/static-rsc-4/54FwHOski0I47JQjPwxbEb0lqs6xLVuMtJgmKTwt5BnSHCMYDnrqasaRzWMmX9uS3CIBW0XLXIzuxjmZHvp2KTQVRGemVJmGLKtaoLjAsx1R1MlbFLdahrz66k5qTxFvsle6PR0_h3MPwpoxeB-vVMv44A1Qxp329umv57DB0wGBILKCMY51bE_T-blUCUtU?purpose=fullsize', category: 'Hair Care', description: 'Bonacure hair mask' },
    { id: 28, name: 'NYX Highlighter', price: 850, image: 'https://images.openai.com/static-rsc-4/QQ6HWwU0OCWWAtLBJ0r7g_6DZ74Qoxg9tGQsXVoT7vGPyaRUKMqCPi6GDB308ONs-Su6E_yWFlA2COAnc_EJPE39vzjoKGUDjUGJtnmU5RmywX9qfdw_7zfEXwFwf6QXSkiY_CvKrtYes-dp1MDMlBWlONqh7VK5OBbAtOjuKBoD7bwrU3pa-tijUm5k-K4f?purpose=fullsize', category: 'Makeup', description: 'Born to glow liquid illuminator' },
    { id: 29, name: 'Kaya Skin Clinic Kit', price: 899, image: 'https://images.openai.com/static-rsc-4/EYoJPIbRm3k3vrOsUO2EttxIJj8gZOqriqT07y6N9KStU9L-kAmBw3QgZqGPk1XcIzpXl8iYEy9q28-DeCedrxyxgCHAowE157lfv8eIeSvu54qvzceG2ilPL_113XNAoEqDWuA1mDAmeqYKu8FfQbEFT1zbI-SIrukweMkN_B7MBUVpHJ6eywYBMJzBA3Q0?purpose=fullsize', category: 'Skincare', description: 'Everyday glow kit' },
    { id: 30, name: 'Jasmine Perfume Oil', price: 350, image: 'https://images.openai.com/static-rsc-4/s04Ls4uI4tfNHF-nh-IjehotZ1OirDb0IpPkmtGDNQqHNQqQ2k30nSFbql6PHjFprdlnYzQFcGr9mecU216PpYDsRWebz2hYLwAygTNyrhFFd-iikRvhTCynChgKmb28ArKKUaXorynr_GFVF1P5nBNvxt9QJYdX_9SELSR39_3t7QmGX2RjuUCnYxoqDET6?purpose=fullsize', category: 'Fragrance', description: 'Pure jasmine essential oil' }
];

// Cart data
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// User session
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    checkUserSession();
    
    // Load products based on current page
    if (document.getElementById('featuredProducts')) {
        loadFeaturedProducts();
    }
    
    if (document.getElementById('productsGrid')) {
        loadAllProducts();
    }
    
    if (document.getElementById('cartItems')) {
        loadCart();
    }
    
    if (document.getElementById('orderItems')) {
        loadOrderSummary();
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
});

// Check user session and update UI
function checkUserSession() {
    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');
    const logoutLink = document.getElementById('logoutLink');
    
    if (currentUser) {
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'inline';
    } else {
        if (loginLink) loginLink.style.display = 'inline';
        if (registerLink) registerLink.style.display = 'inline';
        if (logoutLink) logoutLink.style.display = 'none';
    }
}

// Load featured products on home page
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    const featured = products.slice(0, 4);
    
    container.innerHTML = featured.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300?text=Product'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₹${product.price}</p>
                <p class="product-category">${product.category}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Load all products on products page
function loadAllProducts(category = 'all') {
    const container = document.getElementById('productsGrid');
    let filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300?text=Product'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₹${product.price}</p>
                <p class="product-category">${product.category}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Filter products by category
function filterByCategory(category) {
    if (document.getElementById('productsGrid')) {
        loadAllProducts(category);
    } else {
        // Redirect to products page with category filter
        localStorage.setItem('selectedCategory', category);
        window.location.href = 'products.html';
    }
}

// Handle search
function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const container = document.getElementById('productsGrid');
    
    if (container) {
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query)
        );
        
        container.innerHTML = filtered.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300?text=Product'">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">₹${product.price}</p>
                    <p class="product-category">${product.category}</p>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `).join('');
    }
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Product added to cart!');
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    loadCart();
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    loadCart();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count in header
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = count;
    });
}

// Load cart items on cart page
function loadCart() {
    const container = document.getElementById('cartItems');
    const emptyMessage = document.getElementById('emptyCartMessage');
    const summary = document.getElementById('cartSummary');
    
    if (cart.length === 0) {
        if (emptyMessage) emptyMessage.style.display = 'block';
        if (summary) summary.style.display = 'none';
        container.innerHTML = '<p id="emptyCartMessage" style="text-align: center; padding: 40px; color: #888;">Your cart is empty</p>';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/80?text=Product'">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">₹${item.price}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');
    
    if (summary) summary.style.display = 'block';
    updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal >= 499 ? 0 : 50;
    const total = subtotal + shipping;
    
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
    if (totalEl) totalEl.textContent = `₹${total}`;
}

// Load order summary on checkout page
function loadOrderSummary() {
    const container = document.getElementById('orderItems');
    
    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #888;">Your cart is empty</p>';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="summary-row">
            <span>${item.name} x ${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
        </div>
    `).join('');
    
    updateCartSummary();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #fc2779;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// User Registration (Client-side with localStorage)
function registerUser(name, email, password) {
    // Get existing users from localStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return { success: false, message: 'Email already exists!' };
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password // In real app, this should be hashed
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Set current user session
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    return { success: true, message: 'Registration successful!' };
}

// User Login (Client-side with localStorage)
function loginUser(email, password) {
    // Get users from localStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Add default test users if none exist
    if (users.length === 0) {
        users = [
            { id: 1, name: 'Admin User', email: 'admin@nykaa.com', password: 'password123' },
            { id: 2, name: 'Test User', email: 'test@nykaa.com', password: 'password123' }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        return { success: true, message: 'Login successful!' };
    } else {
        return { success: false, message: 'Invalid email or password!' };
    }
}

// User Logout
function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Form validation for register
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm_password').value;
            
            if (password !== confirmPassword) {
                document.getElementById('registerError').textContent = 'Passwords do not match!';
                return;
            }
            
            const result = registerUser(name, email, password);
            if (result.success) {
                alert(result.message);
                window.location.href = 'index.html';
            } else {
                document.getElementById('registerError').textContent = result.message;
            }
        });
    }
    
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            const result = loginUser(email, password);
            if (result.success) {
                alert(result.message);
                window.location.href = 'index.html';
            } else {
                document.getElementById('loginError').textContent = result.message;
            }
        });
    }
    
    // Checkout form handler
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            // Get order details
            const orderDetails = {
                id: Date.now(),
                user: currentUser,
                items: cart,
                total: cart.reduce((total, item) => total + (item.price * item.quantity), 0),
                shipping: cart.reduce((total, item) => total + (item.price * item.quantity), 0) >= 499 ? 0 : 50,
                delivery: {
                    full_name: document.getElementById('full_name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    address: document.getElementById('address').value,
                    city: document.getElementById('city').value,
                    pincode: document.getElementById('pincode').value
                },
                date: new Date().toISOString()
            };
            
            // Save order to localStorage
            let orders = JSON.parse(localStorage.getItem('orders')) || [];
            orders.push(orderDetails);
            localStorage.setItem('orders', JSON.stringify(orders));
            
            // Clear cart
            cart = [];
            saveCart();
            updateCartCount();
            
            alert(`Order placed successfully! Order ID: ${orderDetails.id}`);
            window.location.href = 'index.html';
        });
    }
});

// Check for category filter on products page load
document.addEventListener('DOMContentLoaded', function() {
    const selectedCategory = localStorage.getItem('selectedCategory');
    if (selectedCategory && document.getElementById('productsGrid')) {
        loadAllProducts(selectedCategory);
        localStorage.removeItem('selectedCategory');
    }
});
