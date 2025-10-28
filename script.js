document.addEventListener('DOMContentLoaded', function() {
    // WhatsApp number (editable)
    const whatsappNumber = '212604387070'; // Updated WhatsApp number (without +, spaces, or dashes)
    
    // Pricing configuration (editable)
    const prices = {
        'جزار': '20,000',
        'مساعد جزار': '17,000',
        'عامل': '15,000'
    };
    
    // DOM Elements
    const form = document.getElementById('umrahForm');
    const categorySelect = document.getElementById('category');
    const priceDisplays = {
        'الجزار': document.getElementById('butcher-price'),
        'مساعد الجزار': document.getElementById('assistant-price'),
        'العامل': document.getElementById('worker-price')
    };
    
    // Update prices in the UI
    function updatePrices() {
        for (const [role, element] of Object.entries(priceDisplays)) {
            if (element) {
                const price = role === 'الجزار' ? prices['جزار'] : 
                             role === 'مساعد الجزار' ? prices['مساعد جزار'] : 
                             prices['عامل'];
                element.textContent = `${price} درهم`;
            }
        }
        
        // Update options in the select element
        const options = categorySelect.querySelectorAll('option');
        options.forEach(option => {
            if (option.value === 'جزار') {
                option.text = `جزار (${prices['جزار']} درهم)`;
            } else if (option.value === 'مساعد جزار') {
                option.text = `مساعد جزار (${prices['مساعد جزار']} درهم)`;
            } else if (option.value === 'عامل') {
                option.text = `عامل (${prices['عامل']} درهم)`;
            }
        });
    }
    
    // Initialize prices
    updatePrices();
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const age = document.getElementById('age').value.trim();
        const category = categorySelect.value;
        
        // Basic validation
        if (!name || !phone || !age || !category) {
            alert('الرجاء ملء جميع الحقول المطلوبة');
            return;
        }
        
        // Validate phone number (Moroccan format)
        const phoneRegex = /^(?:(?:\+|00)212|0)[5-7][0-9]{8}$/;
        if (!phoneRegex.test(phone)) {
            alert('الرجاء إدخال رقم هاتف مغربي صحيح');
            return;
        }
        
        // Format phone number for WhatsApp (remove leading 0 and add 212)
        let formattedPhone = phone.startsWith('0') ? phone.substring(1) : phone;
        formattedPhone = formattedPhone.startsWith('+') ? formattedPhone.substring(1) : formattedPhone;
        formattedPhone = formattedPhone.startsWith('212') ? formattedPhone : `212${formattedPhone}`;
        
        // Create WhatsApp message
        const message = `السلام عليكم، اسمي ${name}، عمري ${age} سنة، أرغب في التسجيل كـ ${category}. رقمي هو ${phone}`;
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // Create WhatsApp URL
        const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        form.reset();
    });
    
    // FAQ Accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentNode;
            const isOpen = item.classList.contains('active');
            
            // Close all other items
            document.querySelectorAll('.faq-item').forEach(faqItem => {
                faqItem.classList.remove('active');
                faqItem.querySelector('.faq-answer').style.maxHeight = 0;
            });
            
            // Toggle current item
            if (!isOpen) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add animation on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.price-card, .form-container, .faq-item');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial styles for animation
    document.querySelectorAll('.price-card, .form-container, .faq-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Run animation on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Update price display when category is selected
    categorySelect.addEventListener('change', function() {
        const selectedOption = this.options[this.selectedIndex];
        if (selectedOption.value) {
            const price = prices[selectedOption.value];
            const priceDisplay = document.getElementById('selected-price');
            if (priceDisplay) {
                priceDisplay.textContent = `${price} درهم`;
                priceDisplay.style.display = 'block';
            }
        }
    });
});
