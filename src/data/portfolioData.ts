import { CaseStudy, WorkExperience, EducationInfo } from '../types';

export const ABOUT_DATA = {
  name: "PHẠM MINH ÁNH",
  birthYear: "2004",
  subtitle: "Content Marketing | Digital Marketing",
  introText: `Mình định hướng phát triển trong lĩnh vực Content Marketing & Branding, nơi mình có thể kết hợp tư duy chiến lược, sáng tạo nội dung và storytelling để tạo ra giá trị cho thương hiệu.\n\nTrong quá trình học tập và trải nghiệm thực tế, mình đã tích lũy kiến thức về Marketing, Truyền thông tích hợp (IMC), Content Marketing và xây dựng thương hiệu. Đồng thời rèn luyện tư duy sáng tạo, khả năng triển khai ý tưởng và làm việc có mục tiêu.\n\nĐịnh hướng trở thành một Marketing Executive chuyên nghiệp — có khả năng kết nối tư duy chiến lược, sự sáng tạo và giá trị thương hiệu để tạo ra những giá trị bền vững.`,
  portraitImage: "https://res.cloudinary.com/dwfwqv9p0/image/upload/v1786713730/726440524_2358795454646161_2868073614113225048_n_1_vzy2zj.jpg",
  lifestyleImage: "/src/assets/images/minh_anh_lifestyle_1786545492624.jpg",
  stats: [
    { label: "Chuyên ngành", value: "Truyền thông & Marketing" },
    { label: "Trường", value: "HUTECH" },
    { label: "Định hướng", value: "Marketing Executive" }
  ]
};

export const EDUCATION_DATA: EducationInfo = {
  university: "Trường Đại Học Công Nghệ Thành Phố Hồ Chí Minh",
  major: "MARKETING – KINH DOANH QUỐC TẾ",
  period: "2022 – 2026",
  gpaStatus: "Sinh viên năm 3 - Chuyên ngành Truyền thông tích hợp & Marketing",
  certifications: [
    {
      title: "Chứng chỉ tin học",
      issuer: "Trung tâm Tin học",
      detail: "Thành thạo Word, Excel, PowerPoint & các phần mềm thiết kế nội dung cơ bản.",
      icon: "laptop"
    },
    {
      title: "English Proficiency B1",
      issuer: "Khung tham chiếu Châu Âu (CEFR)",
      detail: "Khả năng đọc hiểu tài liệu chuyên ngành, giao tiếp công việc và nghiên cứu thị trường.",
      icon: "globe"
    }
  ],
  keyCourses: [
    "Truyền thông Marketing tích hợp (IMC)",
    "Xây dựng & Phát triển Thương hiệu",
    "Nghiên cứu & Hành vi Người tiêu dùng",
    "Sáng tạo Nội dung Multi-channel",
    "Digital Marketing & Social Media Management"
  ]
};

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: "project-1",
    number: "01",
    title: "Vinamilk Plant-Based Arabica Coffee",
    brand: "Vinamilk",
    category: "Product Launch & IMC Campaign",
    coverImage: "/src/assets/images/regenerated_image_1786686906549.png",
    galleryImages: [
      "/src/assets/images/regenerated_image_1786686906549.png",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Chiến dịch định vị dòng thức uống cà phê sữa hạt dinh dưỡng dành cho giới trẻ hiện đại với thông điệp 'Uống khỏe – Tỉnh táo – Sống xanh'.",
    inspiration: "Dự án được lấy cảm hứng từ xu hướng sống lành mạnh (Healthy Lifestyle) và nhu cầu ngày càng tăng đối với đồ uống có nguồn gốc thực vật. Sản phẩm là sự kết hợp giữa hạt cà phê Arabica và sữa hạt nhằm mang đến một thức uống vừa giúp tỉnh táo, vừa bổ dưỡng, phù hợp với lối sống hiện đại của giới trẻ và định hướng \"Uống khỏe – Tỉnh táo – Sống xanh\" của Vinamilk.",
    bigIdea: {
      slogan: "Uống khỏe – Tỉnh táo – Sống xanh",
      concept: "Kết hợp năng lượng từ Arabica với dinh dưỡng từ sữa yến mạch và protein đậu Hà Lan, tạo nên thức uống giúp tỉnh táo nhưng vẫn lành mạnh."
    },
    insight: {
      customerInsight: "Tôi cần một thức uống giúp tỉnh táo khi học tập và làm việc nhưng vẫn tốt cho sức khỏe, không quá nhiều đường như cà phê sữa truyền thống.",
      targetCustomer: {
        age: "18 – 30 tuổi",
        demographics: "Sinh viên & Nhân viên văn phòng tại các đô thị lớn",
        lifestyle: "Người theo đuổi lối sống Healthy, yêu thiên nhiên, chú trọng dinh dưỡng",
        behavior: "Thường xuyên sử dụng đồ uống tiện lợi khi di chuyển, đi làm, đi học"
      }
    },
    marketingMix: {
      product: "Định vị sản phẩm Healthy Coffee Alternative với công thức kết hợp cà phê Arabica và sữa hạt, tạo khác biệt về dinh dưỡng và hương vị.",
      price: "Định giá cạnh tranh, phù hợp khả năng chi trả của giới trẻ, khuyến khích dùng thử.",
      place: "Phân phối đa kênh (Offline + Online) để tối đa hóa độ phủ và sự tiện lợi.",
      promotion: "Truyền thông tích hợp qua TVC, mạng xã hội, sampling và KOL/KOC nhằm tăng nhận diện thương hiệu và thúc đẩy chuyển đổi."
    }
  }
];

export const EXPERIENCE_DATA: WorkExperience[] = [
  {
    id: "exp-1",
    role: "Marketing Intern",
    company: "Công ty TNHH MTV SX TM DV Nội Thất Đức Thông",
    period: "2024",
    logo: "/src/assets/images/furniture_logo_1786545472091.jpg",
    shortSummary: "Đảm nhận lập kế hoạch nội dung, quản lý kênh truyền thông Facebook/TikTok và thực hiện tư vấn sản phẩm nội thất cao cấp cho khách hàng.",
    tasks: [
      "Viết content Facebook, Tiktok.",
      "Lên kế hoạch nội dung.",
      "Tư vấn sản phẩm"
    ],
    details: {
      contentPlan: "Xây dựng Content Calendar hàng tuần/hàng tháng cho các sản phẩm bàn ghế, sofa và đồ trang trí nội thất gia đình & quán cafe.",
      facebookTikTokWork: "Sáng tạo bài viết chuẩn SEO Facebook, kịch bản video ngắn TikTok giới thiệu không gian sống hiện đại, phối màu nội thất và video quay thực tế showroom.",
      customerConsulting: "Trực tiếp tư vấn mẫu mã, chất liệu, kích thước và báo giá cho khách hàng qua Inbox Fanpage, Zalo và hỗ trợ chốt đơn trực tuyến.",
      keyAchievements: [
        "Sáng tạo hơn 40+ bài viết Fanpage và 15+ video ngắn TikTok giới thiệu sản phẩm nội thất.",
        "Tăng tương tác Fanpage thêm 25% trong thời gian thực tập.",
        "Hỗ trợ tư vấn và chốt thành công các đơn hàng bàn ghế quán cafe & gia đình qua kênh Online."
      ]
    }
  }
];

export const CONTACT_DATA = {
  title: "Let's Work Together",
  subtitle: "Mình luôn sẵn sàng hợp tác và đón nhận các cơ hội công việc mới trong lĩnh vực Marketing & Content Creation.",
  email: "Phamminhanhnt@gmail.com",
  phone: "0812142611",
  location: "Ho Chi Minh City, Vietnam",
  socials: [
    { label: "Facebook", url: "https://facebook.com", handle: "Pham Minh Anh" },
    { label: "LinkedIn", url: "https://linkedin.com", handle: "Phạm Minh Ánh" },
    { label: "Zalo", url: "https://zalo.me/0812142611", handle: "0812142611" }
  ]
};
