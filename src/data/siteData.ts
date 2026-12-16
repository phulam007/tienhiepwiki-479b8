export type SearchItem = {
    label: string;
    href: string;
    category: string;
    description: string;
    keywords: string[];
};

export const siteSearchItems: SearchItem[] = [
    {
        label: 'Hàn Lập',
        href: '/nhan-vat/han-lap',
        category: 'Nhân vật',
        description: 'Nhân vật chính của Phàm Nhân Tu Tiên',
        keywords: ['han lap', 'han li', '韩立', 'pham nhan tu tien', 'that huyen mon']
    },
    {
        label: 'Lục Phong',
        href: '/nhan-vat/luc-phong',
        category: 'Nhân vật',
        description: 'Nhân vật mẫu dùng thử giao diện',
        keywords: ['luc phong', 'du lieu mau', 'nguyen anh', 'tinh nguyet mon']
    },
    {
        label: 'Lâm Bạch',
        href: '/nhan-vat/lam-bach',
        category: 'Nhân vật',
        description: 'Nhân vật mẫu cho Võ Động Càn Khôn',
        keywords: ['lam bach', 'vo dong can khoan', 'tao hoa canh']
    },
    {
        label: 'Dương Vân',
        href: '/nhan-vat/duong-van',
        category: 'Nhân vật',
        description: 'Nhân vật phụ từ Đấu Phá Thương Khung',
        keywords: ['duong van', 'dau pha thuong khung', 'au tuong']
    },
    {
        label: 'Phàm Nhân Tu Tiên',
        href: '/bo-truyen',
        category: 'Bộ truyện',
        description: 'Tiểu thuyết của Vong Ngữ, theo chân Hàn Lập trên đường tu tiên',
        keywords: ['pham nhan tu tien', 'han lap', 'tien hiep', 'bo truyen']
    },
    {
        label: 'Võ Động Càn Khôn',
        href: '/bo-truyen',
        category: 'Bộ truyện',
        description: 'Bộ truyện mẫu thứ hai để kiểm tra lọc và gợi ý',
        keywords: ['vo dong can khoan', 'linh dao', 'canh gioi', 'bo truyen']
    },
    {
        label: 'Đấu Phá Thương Khung',
        href: '/bo-truyen',
        category: 'Bộ truyện',
        description: 'Bộ truyện mẫu thứ ba với nhịp phát triển nhanh',
        keywords: ['dau pha thuong khung', 'danh sach', 'bo truyen']
    },
    {
        label: 'Kim Đan',
        href: '/canh-gioi',
        category: 'Cảnh giới',
        description: 'Cảnh giới trung gian trong tu luyện',
        keywords: ['kim dan', 'canh gioi', 'tu tien']
    },
    {
        label: 'Nguyên Anh',
        href: '/canh-gioi',
        category: 'Cảnh giới',
        description: 'Mốc đột phá quan trọng của nhiều hệ thống tu luyện',
        keywords: ['nguyen anh', 'canh gioi', 'dot pha']
    },
    {
        label: 'Luyện Khí',
        href: '/canh-gioi',
        category: 'Cảnh giới',
        description: 'Một tên gọi thường gặp ở giai đoạn nhập môn',
        keywords: ['luyen khi', 'canh gioi', 'nhap mon']
    },
    {
        label: 'Linh Căn',
        href: '/thuat-ngu',
        category: 'Thuật ngữ',
        description: 'Khái niệm nhập môn của tiên hiệp',
        keywords: ['linh can', 'thuat ngu', 'tu tien']
    },
    {
        label: 'Thần Thức',
        href: '/thuat-ngu',
        category: 'Thuật ngữ',
        description: 'Năng lực cảm nhận và điều khiển bằng ý niệm',
        keywords: ['than thuc', 'thuat ngu', 'tu tien']
    },
    {
        label: 'Pháp Bảo',
        href: '/thuat-ngu',
        category: 'Thuật ngữ',
        description: 'Vật phẩm, trang bị hoặc pháp khí trong thế giới tu tiên',
        keywords: ['phap bao', 'phap khi', 'trang bi']
    },
    {
        label: 'Bế Quan',
        href: '/thuat-ngu',
        category: 'Thuật ngữ',
        description: 'Tạm gác việc bên ngoài để chuyên tâm tu luyện, dưỡng thương hoặc chuẩn bị đột phá.',
        keywords: ['be quan', 'be quan tu luyen', 'xuat quan', 'dot pha']
    }
];

export const sampleSections = {
    boTruyen: [
        {
            title: 'Phàm Nhân Tu Tiên',
            slug: 'pham-nhan-tu-tien',
            tagline: 'Con đường tu tiên của phàm nhân',
            description: 'Tiểu thuyết của Vong Ngữ kể về Hàn Lập, một người xuất thân bình dân tìm đường tu tiên.',
            stats: ['Vong Ngữ', 'Hàn Lập', 'Tiên hiệp'],
            highlights: ['Tông môn', 'Cơ duyên', 'Tu vi tăng tiến']
        },
        {
            title: 'Võ Động Càn Khôn',
            slug: 'vo-dong-can-khon',
            tagline: 'Thiên hướng tăng trưởng sức mạnh',
            description: 'Bộ truyện mẫu có nhịp chiến đấu nhanh, hợp để kiểm tra layout thẻ và text dài.',
            stats: ['18 quyển', 'Lâm Động', 'Thượng cổ truyền thừa'],
            highlights: ['Tổ phù', 'Cổ tộc', 'Đột phá']
        },
        {
            title: 'Đấu Phá Thương Khung',
            slug: 'dau-pha-thuong-khung',
            tagline: 'Dòng tu luyện kinh điển nhiều điểm nhấn',
            description: 'Dùng để test danh sách, thẻ tag và độ dài mô tả trên mobile.',
            stats: ['19 quyển', 'Tiêu Viêm', 'Dị hỏa'],
            highlights: ['Dị hỏa', 'Gia tộc', 'Đan dược']
        }
    ],
    canhGioi: [
        {
            title: 'Luyện Khí',
            slug: 'luyen-khi',
            description: 'Giai đoạn nhập môn, tập trung rèn nền tảng cơ bản của người tu hành.',
            level: 'Sơ khởi',
            note: 'Người tu luyện học cách cảm nhận và vận dụng linh khí, tùy thiết lập của truyện.'
        },
        {
            title: 'Kim Đan',
            slug: 'kim-dan',
            description: 'Tên gọi thường gắn với việc ngưng tụ một viên đan bên trong cơ thể.',
            level: 'Trung kỳ',
            note: 'Một số truyện dùng Kết Đan để gọi quá trình kết thành Kim Đan.'
        },
        {
            title: 'Nguyên Anh',
            slug: 'nguyen-anh',
            description: 'Tầng cao của nhiều hệ thống tu luyện, thể hiện bước nhảy về thần thức và pháp lực.',
            level: 'Cao kỳ',
            note: 'Thường được mô tả bằng hình tượng một nguyên anh; cơ chế cụ thể tùy truyện.'
        }
    ],
    thuatNgu: [
        {
            title: 'Linh Căn',
            slug: 'linh-can',
            description: 'Tư chất tu luyện, ảnh hưởng mạnh đến tốc độ hấp thụ linh khí.',
            synonym: 'Tư chất'
        },
        {
            title: 'Thần Thức',
            slug: 'than-thuc',
            description: 'Sức mạnh tinh thần dùng để dò xét, điều khiển pháp bảo và hỗ trợ chiến đấu.',
            synonym: 'Tinh thần lực'
        },
        {
            title: 'Pháp Bảo',
            slug: 'phap-bao',
            description: 'Vũ khí hoặc vật phẩm được luyện chế, mang sức mạnh hỗ trợ tu hành.',
            synonym: 'Trang bị'
        },
        {
            title: 'Bế Quan',
            slug: 'be-quan',
            description: 'Tạm gác việc bên ngoài để chuyên tâm tu luyện. Nhân vật có thể bế quan để dưỡng thương, luyện công pháp hoặc chuẩn bị đột phá. Bế quan không phải một cảnh giới và xuất quan chỉ có nghĩa là kết thúc đợt tu luyện kín, không nhất thiết đã thăng cấp. Ví dụ: một đệ tử bế quan ba tháng để ổn định tu vi rồi trở ra mà vẫn ở cảnh giới cũ.',
            synonym: 'Tu luyện kín'
        }
    ]
};
