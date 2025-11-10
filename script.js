document.addEventListener('DOMContentLoaded', function() {
    
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scroll-top');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                mobileMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('shadow-xl');
            scrollTopBtn.classList.add('visible');
        } else {
            navbar.classList.remove('shadow-xl');
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in-section').forEach(element => {
        observer.observe(element);
    });

    // Restore original: only observe basic fade-in sections
    
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.counter-number').forEach(counter => {
        counterObserver.observe(counter);
    });
    
    const yearsCounter = document.getElementById('years-counter');
    if (yearsCounter) {
        const yearsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateCounter(entry.target, 5);
                }
            });
        }, { threshold: 0.5 });
        yearsObserver.observe(yearsCounter);
    }
    
    const donationBtns = document.querySelectorAll('.donation-amount-btn');
    const customAmountWrapper = document.getElementById('custom-amount-wrapper');
    const customAmountInput = document.getElementById('custom-amount');
    const selectedAmountDisplay = document.getElementById('selected-amount');
    let selectedAmount = 0;
    
    donationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            donationBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const amount = this.getAttribute('data-amount');
            
            if (amount === 'custom') {
                customAmountWrapper.classList.remove('hidden');
                customAmountInput.focus();
            } else {
                customAmountWrapper.classList.add('hidden');
                selectedAmount = parseInt(amount);
                selectedAmountDisplay.textContent = `₹${selectedAmount.toLocaleString('en-IN')}`;
            }
        });
    });
    
    customAmountInput.addEventListener('input', function() {
        selectedAmount = parseInt(this.value) || 0;
        selectedAmountDisplay.textContent = `₹${selectedAmount.toLocaleString('en-IN')}`;
    });
    
    const volunteerForm = document.getElementById('volunteer-form');
    if (volunteerForm) {
        volunteerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            const successMessage = document.createElement('div');
            successMessage.className = 'fixed top-24 right-8 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-fade-in-up';
            successMessage.innerHTML = `
                <div class="flex items-center gap-3">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <div>
                        <div class="font-bold">Thank you, ${name}!</div>
                        <div class="text-sm">We'll contact you soon about volunteer opportunities.</div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(successMessage);
            
            setTimeout(() => {
                successMessage.style.opacity = '0';
                setTimeout(() => {
                    successMessage.remove();
                }, 300);
            }, 5000);
            
            volunteerForm.reset();
            
            console.log('Volunteer submission:', { name, email, phone, message });
        });
    }
    
    // Cause Learn More Modal with Detailed Content
    const causeModal = document.getElementById('cause-modal');
    const causeModalContent = document.getElementById('cause-modal-content');
    const causeModalClose = document.getElementById('cause-modal-close');
    const causeModalBackdrop = document.getElementById('cause-modal-backdrop');
    
    const causeDetails = {
        medical: {
            title: 'Medical Aid Program',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
            content: `
                <div class="space-y-6">
                    <div class="text-center border-b border-gray-200 pb-6">
                        <h2 class="text-3xl sm:text-4xl font-poppins font-black bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent mb-4">Medical Aid Program</h2>
                        <p class="text-lg text-gray-600">Comprehensive Healthcare Services for Underserved Communities</p>
                    </div>
                    
                    <div class="prose prose-lg max-w-none">
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4">Overview</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Samsakar Trust's Medical Aid Program stands as a beacon of hope for thousands of families across India who struggle to access basic healthcare services. In a country where millions lack adequate medical facilities, our program bridges the critical gap between need and care, ensuring that no one is left behind due to financial constraints or geographical barriers.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Our Comprehensive Healthcare Services</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Our medical aid initiative encompasses a wide spectrum of healthcare services designed to address both immediate medical needs and long-term health outcomes. We operate through multiple channels including mobile health camps, permanent clinic facilities, and partnerships with established hospitals and medical professionals.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Free Health Camps</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We organize regular health camps in rural and urban slum areas, bringing medical services directly to communities that need them most. These camps provide free consultations, basic diagnostic tests, vaccinations, and health screenings. Our team of qualified doctors, nurses, and medical volunteers work tirelessly to ensure that every individual receives proper attention and care. In the past year alone, we have conducted over 150 health camps, serving more than 25,000 patients across Karnataka, Maharashtra, and Tamil Nadu.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Emergency Medical Assistance</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Medical emergencies can devastate families financially. Our emergency medical assistance fund provides immediate financial support for critical surgeries, treatments, and hospitalizations. We have helped over 500 families in the last two years, covering expenses for life-saving procedures including cardiac surgeries, cancer treatments, organ transplants, and emergency trauma care. Our streamlined application process ensures that help reaches those in need within 24-48 hours of application approval.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Chronic Disease Management</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We provide ongoing support for individuals suffering from chronic conditions such as diabetes, hypertension, heart disease, and respiratory illnesses. Our program includes regular health check-ups, medication assistance, dietary counseling, and lifestyle modification guidance. We maintain detailed health records for each patient, ensuring continuity of care and early detection of complications.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Maternal and Child Health</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            The health of mothers and children is fundamental to community well-being. Our maternal health program provides prenatal care, safe delivery support, postnatal care, and infant health services. We conduct regular workshops on nutrition, breastfeeding, immunization, and child development. Our child health initiatives include growth monitoring, vaccination drives, and treatment for common childhood illnesses. Over 3,000 mothers and children have benefited from these services in the past year.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Mental Health Support</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Recognizing the critical importance of mental health, we have integrated psychological counseling and support services into our medical aid program. Our team of trained counselors provides individual and group therapy sessions, addressing issues such as depression, anxiety, trauma, and stress management. We also conduct awareness programs to reduce stigma around mental health issues in communities.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Impact and Achievements</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Since its inception, our Medical Aid Program has made a profound impact on the lives of thousands. We have provided medical assistance worth over ₹2.5 crores, conducted more than 500 health camps, and supported over 8,000 individuals with various medical needs. Our success stories include complete recovery from life-threatening conditions, successful management of chronic diseases, and improved quality of life for countless families.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">How You Can Help</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Your support can help us expand our reach and save more lives. Every contribution, whether monetary or through volunteering, makes a tangible difference. Medical professionals can volunteer their time and expertise, while financial contributions help us purchase medicines, medical equipment, and fund critical treatments. Together, we can ensure that quality healthcare is accessible to all, regardless of their economic circumstances.
                        </p>
                    </div>
                </div>
            `
        },
        food: {
            title: 'Food Support Program',
            image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80',
            content: `
                <div class="space-y-6">
                    <div class="text-center border-b border-gray-200 pb-6">
                        <h2 class="text-3xl sm:text-4xl font-poppins font-black bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent mb-4">Food Support Program</h2>
                        <p class="text-lg text-gray-600">Fighting Hunger, Nourishing Communities</p>
                    </div>
                    
                    <div class="prose prose-lg max-w-none">
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4">Overview</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Hunger remains one of the most pressing challenges facing India today. Despite significant economic growth, millions of families struggle to put nutritious food on their tables. Samsakar Trust's Food Support Program addresses this critical need through a comprehensive approach that includes daily meal distribution, emergency food assistance, nutrition programs, and community kitchens.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Our Multi-Faceted Approach</h3>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Daily Meal Distribution</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We operate community kitchens in several locations that prepare and distribute hot, nutritious meals daily to over 1,500 individuals. These meals are carefully planned by nutritionists to ensure they meet basic dietary requirements, including adequate proteins, carbohydrates, vitamins, and minerals. Our kitchens follow strict hygiene standards and use fresh, locally sourced ingredients whenever possible. The meals are distributed to the elderly, daily wage workers, homeless individuals, and families facing temporary financial difficulties.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Emergency Food Assistance</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Natural disasters, job losses, medical emergencies, and other crises can suddenly leave families without food. Our emergency food assistance program provides immediate relief through food kits containing essential items like rice, dal, cooking oil, spices, and basic vegetables. These kits are designed to sustain a family of four for approximately one week. In the past year, we have distributed over 5,000 emergency food kits to families in distress.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Nutrition Programs for Children</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Malnutrition among children is a serious concern that affects their physical and mental development. Our specialized nutrition program targets children under the age of 12, providing them with nutrient-rich meals, health supplements, and regular health check-ups. We work closely with schools and community centers to ensure that children receive proper nutrition during their critical growth years. Over 2,000 children are currently enrolled in this program, showing significant improvements in their health indicators.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Senior Citizen Meal Program</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Elderly individuals, especially those living alone or with limited family support, often struggle to prepare meals. Our senior citizen meal program delivers freshly prepared, easy-to-digest meals to over 300 elderly individuals daily. These meals are tailored to meet the specific dietary needs of older adults, including reduced salt and sugar content, and are delivered with care and respect by our dedicated volunteers.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Festival and Special Occasion Meals</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Festivals and special occasions should be times of joy and celebration for everyone. We organize special meal distributions during major festivals like Diwali, Eid, Christmas, and other cultural celebrations, ensuring that families can celebrate together with proper meals. These events also serve as opportunities to bring communities together and spread happiness.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Sustainability and Community Involvement</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Our food support program is designed to be sustainable and community-driven. We partner with local farmers and suppliers to source ingredients, supporting the local economy. Community members are encouraged to volunteer in meal preparation and distribution, fostering a sense of ownership and solidarity. We also conduct workshops on nutrition, food preservation, and budget-friendly cooking to empower families to make better food choices.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Impact Statistics</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Since the program's launch, we have served over 1.2 million meals, distributed more than 15,000 emergency food kits, and supported thousands of families during difficult times. Our community kitchens operate 365 days a year, ensuring that no one goes hungry. The program has not only addressed immediate hunger but has also contributed to improved health outcomes, better school attendance among children, and enhanced community cohesion.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Partnerships and Support</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We collaborate with restaurants, hotels, catering services, and food manufacturers who contribute surplus food and ingredients. Corporate partnerships have enabled us to scale our operations and reach more communities. Individual donors and volunteers form the backbone of our program, contributing time, resources, and compassion that make our work possible.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">How You Can Contribute</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            There are multiple ways to support our food support program. You can sponsor meals for a day, week, or month. Volunteers are always welcome to help with meal preparation, packaging, and distribution. Food donations in kind are also accepted. Financial contributions help us purchase ingredients, maintain kitchen facilities, and expand our reach to more communities. Every contribution, no matter how small, helps us feed another hungry person and bring hope to another family.
                        </p>
                    </div>
                </div>
            `
        },
        education: {
            title: 'Education Support Program',
            image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
            content: `
                <div class="space-y-6">
                    <div class="text-center border-b border-gray-200 pb-6">
                        <h2 class="text-3xl sm:text-4xl font-poppins font-black bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent mb-4">Education Support Program</h2>
                        <p class="text-lg text-gray-600">Empowering Minds, Transforming Futures</p>
                    </div>
                    
                    <div class="prose prose-lg max-w-none">
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4">Overview</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Education is the most powerful tool for breaking the cycle of poverty and creating lasting change. Samsakar Trust's Education Support Program is dedicated to ensuring that every child, regardless of their economic background, has access to quality education. We believe that education is not a privilege but a fundamental right, and we work tirelessly to make this right accessible to all.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Comprehensive Educational Initiatives</h3>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Scholarship Programs</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Our scholarship program provides financial assistance to meritorious students from economically disadvantaged backgrounds. We offer scholarships for school fees, college tuition, books, uniforms, and other educational expenses. The program covers students from primary school through postgraduate studies. Currently, we support over 500 students across various educational levels. Our selection process is transparent and merit-based, ensuring that deserving students receive the support they need to pursue their academic dreams.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">After-School Tutoring Centers</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Many children from underprivileged backgrounds struggle academically due to lack of proper guidance and resources at home. Our after-school tutoring centers provide free coaching in core subjects like Mathematics, Science, English, and Social Studies. These centers are equipped with learning materials, computers, and qualified teachers who provide personalized attention to each student. We currently operate 12 tutoring centers serving over 800 students, with many showing significant improvement in their academic performance.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Digital Literacy Programs</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            In today's digital age, computer literacy is essential for academic and professional success. Our digital literacy programs teach children and young adults basic computer skills, internet usage, and essential software applications. We have established computer labs in several locations, providing hands-on training to over 1,200 students annually. This program has opened up new opportunities for many students, enabling them to compete in the modern job market.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Educational Material Distribution</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We regularly distribute school supplies including notebooks, pens, pencils, textbooks, bags, and uniforms to students in need. These materials, though seemingly small, can be a significant financial burden for many families. By providing these essentials, we ensure that children can attend school with dignity and focus on their studies without worrying about basic supplies. We have distributed educational materials to over 3,000 students in the past year.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Career Counseling and Guidance</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Choosing the right career path is crucial for a student's future success. Our career counseling program provides guidance to high school and college students, helping them identify their strengths, interests, and suitable career options. We organize career fairs, invite professionals from various fields to share their experiences, and provide information about different career paths, higher education options, and scholarship opportunities.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Skill Development Workshops</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Beyond academic education, we conduct workshops on life skills, communication, leadership, and entrepreneurship. These workshops help students develop confidence, critical thinking abilities, and practical skills that are essential for success in life. We also organize science fairs, debate competitions, and cultural events that provide platforms for students to showcase their talents and build self-esteem.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Support for Special Needs Students</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We recognize that students with special needs require additional support and resources. Our program includes specialized assistance for children with learning disabilities, physical challenges, and other special needs. We work with special educators and therapists to provide appropriate support and ensure inclusive education opportunities.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Success Stories and Impact</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Our Education Support Program has transformed the lives of countless students. Many of our scholarship recipients have gone on to pursue higher education at prestigious institutions, secure good jobs, and become role models in their communities. Over 200 students supported by our program have completed their graduation, and more than 50 have pursued postgraduate studies. Several have returned as volunteers and donors, creating a beautiful cycle of giving back.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Community Engagement</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We actively engage parents and community members in our education initiatives. We conduct parent-teacher meetings, awareness sessions on the importance of education, and workshops on how parents can support their children's learning at home. This community involvement has resulted in increased enrollment rates, better attendance, and improved academic outcomes.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">How You Can Support</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Education is an investment in the future, and your support can help shape countless futures. You can sponsor a child's education, donate educational materials, volunteer as a tutor or mentor, or contribute to our scholarship fund. Teachers and educators can volunteer their expertise, while professionals can share their career experiences with students. Every contribution helps us build a more educated, empowered, and equitable society.
                        </p>
                    </div>
                </div>
            `
        },
        women: {
            title: 'Women Empowerment Program',
            image: 'attached_assets/WhatsApp Image 2025-11-04 at 10.18.12 AM_1762329925065.jpeg',
            content: `
                <div class="space-y-6">
                    <div class="text-center border-b border-gray-200 pb-6">
                        <h2 class="text-3xl sm:text-4xl font-poppins font-black bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">Women Empowerment Program</h2>
                        <p class="text-lg text-gray-600">Empowering Women to Empower the Nation</p>
                    </div>
                    
                    <div class="prose prose-lg max-w-none">
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4">Overview</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Women empowerment is at the heart of Samsakar Trust's mission. We firmly believe that when women are empowered, entire communities and nations prosper. Our comprehensive Women Empowerment Program addresses multiple dimensions of empowerment including economic independence, skill development, health awareness, legal rights, and leadership development. Through this program, we have transformed the lives of thousands of women across India.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Comprehensive Empowerment Initiatives</h3>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Vocational Training and Skill Development</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Economic independence is fundamental to women's empowerment. Our vocational training programs equip women with marketable skills that enable them to earn a livelihood and support their families. We offer training in various fields including tailoring and garment making, beauty and wellness services, food processing and preservation, handicrafts, computer skills, and small business management. Our training centers are equipped with modern equipment and tools, and our instructors are experienced professionals who provide hands-on training. Over 2,500 women have completed our vocational training programs, with more than 70% successfully establishing their own businesses or finding employment.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Entrepreneurship Development</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We go beyond skill training to support women in starting and running their own businesses. Our entrepreneurship development program includes business planning workshops, financial literacy training, access to microfinance and loans, marketing support, and mentorship. We help women identify viable business opportunities, develop business plans, and navigate the challenges of entrepreneurship. Many of our program graduates have successfully established businesses in sectors like food catering, garment manufacturing, beauty salons, and handicraft production, creating employment opportunities for others in their communities.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Self-Help Groups and Collective Action</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We facilitate the formation of self-help groups (SHGs) where women come together to save money, access credit, and support each other's economic activities. These groups provide a platform for collective decision-making, mutual support, and community organizing. We have helped establish over 100 SHGs with more than 1,500 active members. These groups have collectively saved over ₹50 lakhs and accessed loans worth more than ₹2 crores for various income-generating activities.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Health and Wellness Programs</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Women's health is crucial for their empowerment. We conduct regular health camps focusing on women's health issues including reproductive health, maternal care, nutrition, and prevention of common diseases. We provide health education, screenings, and referrals for specialized care. Our wellness programs include yoga classes, fitness sessions, and stress management workshops. We also address mental health issues and provide counseling services for women facing domestic violence, depression, or other challenges.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Legal Awareness and Rights Education</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Knowledge of legal rights is essential for women's empowerment. We conduct legal awareness workshops covering topics such as property rights, inheritance laws, domestic violence laws, workplace rights, and legal procedures for seeking justice. We partner with legal aid organizations to provide free legal counseling and support for women facing legal issues. Our legal awareness programs have empowered thousands of women to assert their rights and seek justice when needed.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Leadership Development</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            We believe in developing women leaders who can drive change in their communities. Our leadership development program includes training in public speaking, community organizing, conflict resolution, and decision-making. We encourage and support women to take up leadership roles in their communities, SHGs, and local governance bodies. Many of our program participants have become community leaders, SHG coordinators, and active participants in local governance.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Digital Literacy for Women</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            In the digital age, computer and internet literacy are essential skills. Our digital literacy program specifically targets women, teaching them basic computer skills, internet usage, online banking, digital marketing, and e-commerce. This knowledge has enabled many women to expand their businesses online, access government services digitally, and connect with wider markets and opportunities.
                        </p>
                        
                        <h4 class="text-xl font-poppins font-bold text-deep-green mb-3 mt-6">Financial Literacy and Banking</h4>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Financial independence requires financial literacy. We conduct workshops on budgeting, saving, banking, insurance, and investment basics. We help women open bank accounts, understand banking services, and manage their finances effectively. This knowledge empowers women to make informed financial decisions and secure their economic future.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Impact and Transformation</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            The impact of our Women Empowerment Program extends far beyond individual women. Empowered women invest in their children's education, improve family nutrition, make better healthcare decisions, and contribute to community development. Studies show that when women earn income, they reinvest 90% of it in their families, compared to 30-40% for men. Our program has created a ripple effect, transforming not just individual lives but entire families and communities.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">Success Stories</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            The success stories from our program are inspiring. Women who once struggled to make ends meet are now successful entrepreneurs employing others. Women who were confined to their homes are now community leaders. Women who lacked confidence are now training others and sharing their knowledge. These transformations demonstrate the power of empowerment and the potential that exists in every woman when given the right opportunities and support.
                        </p>
                        
                        <h3 class="text-2xl font-poppins font-bold text-deep-green mb-4 mt-8">How You Can Support</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Supporting women empowerment is an investment in a better future for all. You can contribute by sponsoring a woman's training, donating to our microfinance fund, volunteering your skills to train women, or providing mentorship. Corporate partnerships can help us scale our programs and reach more women. Every contribution, whether financial or through volunteering, helps us empower more women and create a more equitable society where women can realize their full potential and contribute meaningfully to nation-building.
                        </p>
                    </div>
                </div>
            `
        }
    };
    
    document.querySelectorAll('.cause-learn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const cause = this.getAttribute('data-cause');
            const details = causeDetails[cause];
            
            if (details) {
                causeModalContent.innerHTML = details.content;
                causeModal.classList.remove('hidden');
                causeModal.classList.add('flex');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    function closeCauseModal() {
        causeModal.classList.add('hidden');
        causeModal.classList.remove('flex');
        causeModalContent.innerHTML = '';
        document.body.style.overflow = '';
    }
    
    if (causeModalClose) {
        causeModalClose.addEventListener('click', closeCauseModal);
    }
    
    if (causeModalBackdrop) {
        causeModalBackdrop.addEventListener('click', closeCauseModal);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.3s ease-out;
        }
    `;
    document.head.appendChild(style);

    // Gallery Filter Functionality
    const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryFilterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            galleryFilterBtns.forEach(b => {
                b.classList.remove('active');
                b.classList.remove('bg-gradient-to-r', 'from-warm-orange', 'to-coral', 'text-white');
                b.classList.add('bg-white', 'text-deep-green', 'border-2', 'border-deep-green');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            this.classList.remove('bg-white', 'text-deep-green', 'border-2', 'border-deep-green');
            this.classList.add('bg-gradient-to-r', 'from-warm-orange', 'to-coral', 'text-white');
            
            const filter = this.getAttribute('data-filter');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Video Modal Functionality for Testimonials
    const videoModal = document.getElementById('video-modal');
    const videoModalIframe = document.getElementById('video-modal-iframe');
    const videoModalClose = document.getElementById('video-modal-close');
    const videoModalBackdrop = document.getElementById('video-modal-backdrop');
    
    document.querySelectorAll('.testimonial-video').forEach(item => {
        item.addEventListener('click', function() {
            const videoUrl = this.getAttribute('data-video-url');
            if (videoUrl) {
                videoModalIframe.src = videoUrl + '?autoplay=1';
                videoModal.classList.remove('hidden');
                videoModal.classList.add('flex');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    function closeVideoModal() {
        videoModal.classList.add('hidden');
        videoModal.classList.remove('flex');
        videoModalIframe.src = '';
        document.body.style.overflow = '';
    }
    
    if (videoModalClose) {
        videoModalClose.addEventListener('click', closeVideoModal);
    }
    
    if (videoModalBackdrop) {
        videoModalBackdrop.addEventListener('click', closeVideoModal);
    }
    
    // Gallery Lightbox Functionality
    const galleryLightbox = document.getElementById('gallery-lightbox');
    const galleryLightboxContent = document.getElementById('gallery-lightbox-content');
    const galleryLightboxClose = document.getElementById('gallery-lightbox-close');
    const galleryLightboxBackdrop = document.getElementById('gallery-lightbox-backdrop');
    
        document.querySelectorAll('.gallery-image-item, .gallery-video-item').forEach(item => {
            item.addEventListener('click', function() {
                const type = this.getAttribute('data-type');
                const src = this.getAttribute('data-src');
                const videoUrl = this.getAttribute('data-video-url');
                const videoType = this.getAttribute('data-video-type') || 'youtube'; // 'youtube' or 'uploaded'
                
                if (type === 'video' && videoUrl) {
                    if (videoType === 'youtube' || videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
                        // YouTube video
                        const embedUrl = videoUrl.includes('embed') ? videoUrl : videoUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/');
                        galleryLightboxContent.innerHTML = `
                            <iframe src="${embedUrl}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full h-full"></iframe>
                        `;
                    } else {
                        // Uploaded video (MP4, WebM, etc.)
                        galleryLightboxContent.innerHTML = `
                            <video controls autoplay class="w-full h-full" style="object-fit: contain;">
                                <source src="${videoUrl}" type="video/mp4">
                                <source src="${videoUrl}" type="video/webm">
                                Your browser does not support the video tag.
                            </video>
                        `;
                    }
                } else if (type === 'image' && src) {
                    galleryLightboxContent.innerHTML = `
                        <img src="${src}" alt="Gallery Image" class="w-full h-full object-contain">
                    `;
                }
                
                galleryLightbox.classList.remove('hidden');
                galleryLightbox.classList.add('flex');
                document.body.style.overflow = 'hidden';
            });
        });
    
    function closeGalleryLightbox() {
        galleryLightbox.classList.add('hidden');
        galleryLightbox.classList.remove('flex');
        galleryLightboxContent.innerHTML = '';
        document.body.style.overflow = '';
    }
    
    if (galleryLightboxClose) {
        galleryLightboxClose.addEventListener('click', closeGalleryLightbox);
    }
    
    if (galleryLightboxBackdrop) {
        galleryLightboxBackdrop.addEventListener('click', closeGalleryLightbox);
    }
    
    // Donate Button - Scroll to QR Scanner
    const proceedDonateBtn = document.getElementById('proceed-donate-btn');
    if (proceedDonateBtn) {
        proceedDonateBtn.addEventListener('click', function() {
            const qrSection = document.getElementById('qr-scanner-section');
            if (qrSection) {
                qrSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // Add a highlight animation
                qrSection.style.animation = 'pulse 2s ease-in-out';
                setTimeout(() => {
                    qrSection.style.animation = '';
                }, 2000);
            }
        });
    }
    
    // Close modals on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (!videoModal.classList.contains('hidden')) {
                closeVideoModal();
            }
            if (!galleryLightbox.classList.contains('hidden')) {
                closeGalleryLightbox();
            }
            if (!causeModal.classList.contains('hidden')) {
                closeCauseModal();
            }
        }
    });
});