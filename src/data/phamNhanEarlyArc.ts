const book = '/bo-truyen/pham-nhan-tu-tien/';
type GuideLink = { href: string; text: string; label?: "return" };
type GuideSection = { id: string; title: string; chapters: number[]; body: string; related?: GuideLink; originalSource?: GuideLink };
type Guide = { slug: string; title: string; description: string; intro: string; scope: string; next: GuideLink; sections: GuideSection[] };
export const earlyArcGuides: Guide[] = [
  {
    "slug": "mac-phu-gia-nguyen-thanh",
    "title": "Mặc phủ ở Gia Nguyên thành: các phu nhân và cuộc gặp Hàn Lập",
    "description": "Tra cứu năm phu nhân Mặc phủ, Kinh Giao hội, cách các phu nhân xét vị khách họ Hàn và thỏa thuận ở chương 124.",
    "intro": "Hàn Lập tới Gia Nguyên thành sau chặng Thất Huyền Môn. Cùng ở Mặc phủ nhưng mỗi người giữ một vai trò khác nhau: có người chỉ được nhắc qua gia thế, có người trực tiếp thử hoặc thương lượng với vị khách họ Hàn.",
    "scope": "Có tiết lộ chương 104, 111, 112 và 124 của nguyên tác Vong Ngữ. Không dùng tình tiết riêng từ bản hoạt hình.",
    "next": {
      "href": "/nhan-vat/mac-dai-phu/",
      "text": "Hồ sơ Mặc đại phu"
    },
    "sections": [
      {
        "id": "thu-tu-nam-phu-nhan",
        "title": "Năm phu nhân Mặc phủ theo thứ tự cưới",
        "chapters": [
          104,
          111
        ],
        "body": "Thứ tự tra tên là Kim thị, Lý thị, Lưu thị, Nghiêm thị và Vương thị. Các cách gọi Đại, Nhị, Tam, Tứ và Ngũ phu nhân dựa vào thứ tự cưới, không phải tuổi. Kim thị đã mất; khi Nghiêm thị chào ba người bước vào, bà lần lượt gọi Nhị tỷ, Tam tỷ và Ngũ muội. Vậy bốn người đang có mặt không phải là toàn bộ năm người được kể trong gia thế."
      },
      {
        "id": "kinh-giao-hoi",
        "title": "Kinh Giao hội khác gì Mặc phủ?",
        "chapters": [
          104
        ],
        "body": "Kinh Giao hội là bang hội do Mặc đại phu lập, đặt tổng đà tại Gia Nguyên thành. Mặc phủ trong các cảnh tiếp khách là nhà họ Mặc, nơi các phu nhân bàn việc của gia đình. Địa điểm cùng ở Gia Nguyên thành không biến hai tên gọi thành một: lời kể về hội viên và phân đà ở chương 104 nói về bang hội."
      },
      {
        "id": "thu-phan-ung-han-lap",
        "title": "Tam phu nhân thử người họ Hàn bằng cách nào?",
        "chapters": [
          111,
          112
        ],
        "body": "Hàn Lập vận Trường Xuân Công để ổn định tâm trí trước khi nhìn lại. Khi bàn riêng, Tam phu nhân lấy khả năng tỉnh táo trở lại của anh để đối chiếu với người họ Ngô đến trước. Phép thử cho cả nhóm thêm lý do để đánh giá anh khác người trước, chứ không phải một giấy tờ hay tín vật xác nhận danh tính."
      },
      {
        "id": "nghiem-thi-bao-chung",
        "title": "Nghiêm thị đứng ra bảo chứng cho ai?",
        "chapters": [
          124
        ],
        "body": "Nghiêm thị đã uống viên thuốc của mình. Bà ngăn Nhị phu nhân Lý thị uống và xin Hàn Lập để một mình bà đứng ra bảo chứng. Anh chấp thuận để các phu nhân còn lại không phải uống. Sau cuộc trao đổi, anh hẹn ngày hôm sau quay lại lấy bức chân dung và những thứ cần thiết trước khi đến sơn trang.",
        "related": {"href": "/nhan-vat/nghiem-thi/", "text": "Hồ sơ Nghiêm thị"}
      }
    ]
  },
  {
    slug: 'thai-nam-va-thang-tien-hoi',
    title: 'Thái Nam tiểu hội, Thăng Tiên Hội và Thăng Tiên Lệnh',
    description: 'Tra cứu giai đoạn Hàn Lập đến Thái Nam: nơi gặp tán tu, cách dùng linh thạch và sự khác nhau giữa Thăng Tiên Hội và Thăng Tiên Lệnh.',
    intro: 'Ba cái tên dễ lẫn khi Hàn Lập bước vào giới tu tiên. Thái Nam tiểu hội là nơi gặp gỡ và trao đổi, Thăng Tiên Hội gắn với việc tranh cơ hội, còn Thăng Tiên Lệnh là tín vật mà Hàn Lập mang đến Hoàng Phong Cốc.',
    scope: 'Có tiết lộ tình tiết chương 126–146 của nguyên tác Vong Ngữ. Riêng mục linh thạch có đối chiếu thêm chương 152. Không đối chiếu số tập hoạt hình.',
    next: {href: book + 'hoang-phong-coc/', text: 'Những ngày đầu ở Hoàng Phong Cốc'},
    sections: [
      { id: 'thai-nam-son-va-tieu-hoi', title: 'Thái Nam Sơn và Thái Nam tiểu hội', chapters: [126, 142],
        body: 'Thái Nam Sơn là địa danh gần thành Quảng Quý; Thái Nam tiểu hội là cuộc gặp của giới tu luyện ở khu vực ấy. Nếu đang dò chương, chương 126 mở bằng cảnh vùng núi, còn chương 142 cho thấy tiểu hội đã kết thúc và người dự bắt đầu rời cốc. Hai mốc giúp phân biệt tên nơi chốn với tên sự kiện.' },
      { id: 'tan-tu-o-thai-nam', title: 'Tán tu ở Thái Nam', chapters: [130],
        body: 'Ở chương 130, một nhóm người tu hành thấy Hàn Lập đứng một mình nên tới bắt chuyện. Họ tự giới thiệu là tán tu và đoán anh cũng đến hội một mình. “Tán tu” ở đoạn này nói về việc không có môn phái đứng sau, không phải tên một cảnh giới hay một bang hội.' },
      { id: 'linh-thach', title: 'Linh thạch dùng để giao dịch', chapters: [131, 152],
        body: 'Linh thạch vừa chứa linh khí để hỗ trợ tu luyện, vừa là vật trao đổi giữa các tu sĩ. Chương 131 giải thích vai trò này; đến chương 152, Hàn Lập nhận ra linh thạch trung phẩm nhờ dao động linh lực rõ hơn, chứ không chỉ nhờ màu. Đây là hai cách nhận diện hữu ích khi đọc các đoạn mua bán về sau.' },
      { id: 'thang-tien-hoi', title: 'Thăng Tiên Hội và phần thưởng Trúc Cơ Đan', chapters: [134, 146],
        body: 'Chương 134 gọi tên Thăng Tiên Hội như một sự kiện riêng được những người đang dự hội nhắc đến. Hàn Lập về sau nhớ đến cuộc tranh đấu ở Thiên Vụ Đài để giải thích vì sao Trúc Cơ Đan có giá trị lớn. Nói gọn: Thái Nam tiểu hội là nơi họ gặp và bàn chuyện, không phải chính cuộc tranh đấu ấy.' },
      { id: 'thang-tien-lenh', title: 'Thăng Tiên Lệnh dẫn Hàn Lập đến Hoàng Phong Cốc', chapters: [142, 145],
        body: 'Thăng Tiên Lệnh là một vật có thể cầm và trình, không phải tên khác của đại hội. Chương 142 cho thấy Hàn Lập giữ lệnh và tính đường tới Hoàng Phong Cốc. Ở chương 145, chưởng môn và các trưởng bối trong cốc đã bàn về người giữ lệnh; đó là mốc để đọc tiếp con đường nhập môn của anh.' },
    ],
  },
  {
    slug: 'hoang-phong-coc',
    title: 'Hoàng Phong Cốc: Hàn Lập nhập môn và nhận việc ở Bách Dược Viên',
    description: 'Tra các chương 145–153 về cuộc đổi Trúc Cơ Đan, nơi ở và chỗ học của tân đệ tử, việc trông Bách Dược Viên và kho của Hoàng Phong Cốc.',
    intro: 'Trong những chương đầu ở Hoàng Phong Cốc, Hàn Lập đi qua nhiều nơi có chức năng khác nhau: nơi tiếp khách, khu nhà đệ tử, chỗ hướng dẫn tu luyện, vườn dược và kho của môn phái. Dùng các mốc dưới đây để tìm đúng đoạn.',
    scope: 'Có tiết lộ tình tiết chương 145–153 của nguyên tác Vong Ngữ. Không kể những biến cố sau giai đoạn nhập môn.',
    next: {href: book + 'truc-co-dan-va-dia-hoa/', text: 'Trúc Cơ Đan và Địa Phế Hỏa'},
    sections: [
      { id: 'doi-suat-truc-co-dan', title: 'Diệp sư thúc muốn đổi suất Trúc Cơ Đan', chapters: [145, 146, 147],
        body: 'Diệp sư thúc muốn đưa vật bồi đổi để Hàn Lập tự nguyện nhường phần Trúc Cơ Đan gắn với Thăng Tiên Lệnh. Chưởng môn Chung Linh Đạo nhắc ông không được ép giao dịch. Sau khi hai người bàn xong, Hàn Lập được đưa vào chính điện gặp chưởng môn. Đây là vụ thương lượng về một suất đan, không phải cảnh thi đấu hay đột phá Trúc Cơ.',
        related: { href: book + 'truc-co-dan-va-dia-hoa/', text: 'Đọc tiếp: từ đan phương đến việc tìm lửa luyện' } },
      { id: 'nha-da-tan-de-tu', title: 'Khu nhà đá dành cho tân đệ tử', chapters: [148],
        body: 'Vương sư thúc dẫn Hàn Lập tới một khu nhà bằng đá núi, lúc ấy còn vắng vì đợt tân đệ tử chưa vào. Ông giải thích đây là chỗ ở ban đầu; khi tu vi tiến triển, đệ tử sẽ chuyển đi tìm nơi ở khác. Những căn nhà này không phải Bách Dược Viên, nơi Hàn Lập đến vì nhận việc sau đó.' },
      { id: 'noi-huong-dan-tu-luyen', title: 'Nơi hướng dẫn tu luyện dưới chân núi', chapters: [149],
        body: 'Sau khi Hàn Lập nhận đồ, Vương sư thúc dẫn anh đến một tòa nhà đá dưới chân núi để gặp đệ tử phụ trách hướng dẫn tu luyện. Bản Anh gọi nơi này là Cultivation Guidance Pavilion. Chương này mô tả nơi đệ tử lui tới để tiếp nhận chỉ dẫn, khác với kho cất đơn phương và bí quyết được nhắc ở chương 153.' },
      { id: 'bach-duoc-vien', title: 'Việc trông Bách Dược Viên có hạn nộp dược liệu', chapters: [150, 151],
        body: 'Hàn Lập chọn việc trông Bách Dược Viên, với điều kiện mỗi năm giao đủ một lượng dược liệu quý. Người tiếp nhận nhiệm vụ cảnh báo những người từng thử đã thất bại và bị phạt linh thạch. Chương 150 là lúc anh chọn việc; chương 151 mới theo anh tới vườn. Điểm cần nhớ không chỉ là trồng thuốc, mà còn là trách nhiệm giao đủ sản lượng.' },
      { id: 'kho-don-phuong-va-phap-khi', title: 'Kho đơn phương, pháp khí và bí quyết', chapters: [153],
        body: 'Bản Anh gọi nơi này là Yue Lu Hall. Nằm ở lưng chừng núi và được bảo vệ bằng trận pháp, đây là kho chuyên cất pháp khí, công thức luyện đan và bí quyết. Nơi này còn hỗ trợ việc luyện chế và có một số nguyên liệu thông dụng, nên không nên hiểu nó chỉ là thư viện để đọc công pháp.' },
    ],
  },
  {
    "slug": "truc-co-dan-va-dia-hoa",
    "title": "Trúc Cơ Đan và Địa Hỏa: Hàn Lập vướng gì khi luyện đan?",
    "description": "Tra các chương 154–160: ngọc giản Trúc Cơ Đan, Tiên Thiên Chân Hỏa, Địa Phế Hỏa, Định Nhan Đan và nguồn linh dược.",
    "intro": "Có được đan phương chưa đủ để Hàn Lập luyện Trúc Cơ Đan. Chặng này có hai vướng mắc khác nhau: lấy đâu ra lửa để luyện, và tìm nguyên liệu ở đâu. Định Nhan Đan là trường hợp đối chiếu để thấy vì sao không thể nhìn độ khó của một đan phương chỉ qua số bước.",
    "scope": "Tiết lộ chương 154–160 của nguyên tác Vong Ngữ. Tên thuật ngữ có thể khác giữa các bản dịch; các chương dẫn tới bản Wuxiaworld.",
    "next": {
      "href": "/bo-truyen/pham-nhan-tu-tien/cam-dia-va-phuong-thi-hoang-phong-coc/",
      "text": "Cấm địa và chuyến đi phường thị"
    },
    "sections": [
      {
        "id": "ngoc-gian-dan-phuong",
        "title": "Hàn Lập tìm thấy đan phương Trúc Cơ Đan ở đâu?",
        "chapters": [
          154,
          155
        ],
        "body": "Ở kho của Hoàng Phong Cốc, Hàn Lập chọn lối có chữ “Đan”. Sang chương 155, anh đọc một ngọc giản và nhận ra đó là đan phương đang tìm. Ngọc giản chứa cách luyện, từ gom nguyên liệu đến kết đan; đây chưa phải một viên Trúc Cơ Đan có sẵn để uống."
      },
      {
        "id": "tien-thien-chan-hoa",
        "title": "Tiên Thiên Chân Hỏa vướng ở cảnh giới nào?",
        "chapters": [
          155
        ],
        "body": "Đan phương nêu điều kiện dùng Tiên Thiên Chân Hỏa. Theo phần giải thích ở chương 155, tu sĩ có thể tự dùng loại lửa này sau khi đạt Trúc Cơ. Đó là chỗ mắc của Hàn Lập: anh đang tìm cách luyện viên đan để lên đúng cảnh giới mà điều kiện trong đan phương nhắc tới."
      },
      {
        "id": "dia-phe-hoa",
        "title": "Địa Phế Hỏa khác gì Tiên Thiên Chân Hỏa?",
        "chapters": [
          156
        ],
        "body": "Từ lời chào bán một lò chịu nhiệt, Hàn Lập nghe Từ trưởng lão nhắc đến Địa Phế Hỏa và hỏi có thể dùng nó thay Chân Hỏa không. Tên thứ nhất ở đây chỉ nguồn lửa bên ngoài được nhắc cùng lò luyện; tên thứ hai là loại lửa gắn với tu vi của người luyện. Mốc này mở ra một hướng tìm hiểu chứ chưa phải cảnh Hàn Lập luyện đan thành công.",
        "related": {
          "href": "/nhan-vat/tu-truong-lao/",
          "text": "Hồ sơ Từ trưởng lão"
        }
      },
      {
        "id": "dinh-nhan-dan",
        "title": "Định Nhan Đan cần dược liệu lâu năm",
        "chapters": [
          159
        ],
        "body": "Đan phương Định Nhan Đan không đòi Chân Hỏa, và các loại nguyên liệu không xa lạ với Hàn Lập. Cái khó nằm ở tuổi dược liệu: nhiều vị phải đạt ít nhất ngàn năm. Việc thúc dược liệu trưởng thành khiến hướng này khả thi với anh, nhưng nó không giải quyết bài toán nguyên liệu cho Trúc Cơ Đan."
      },
      {
        "id": "duoc-lieu-ngoc-tuy-chi",
        "title": "Ngọc Tủy Chi xuất hiện ở đoạn nào?",
        "chapters": [
          160
        ],
        "body": "Bản Wuxiaworld gọi vị này là Chalcedony Mushroom. Hàn Lập hỏi Ngô Phong về nguồn của nó cùng các linh dược phục vụ việc luyện Trúc Cơ Đan. Đây là mốc tra cứu về nơi kiếm nguyên liệu, không phải đoạn liệt kê đầy đủ mọi vị hay cảnh Hàn Lập đã hái được nấm."
      }
    ]
  },
  {
    "slug": "cam-dia-va-phuong-thi-hoang-phong-coc",
    "title": "Cấm địa Huyết Sắc và phường thị Hoàng Phong Cốc",
    "description": "Tra các chương 160–164: điều kiện vào cấm địa, quyết định của Hàn Lập, phường thị, pháp khí và cuộc định tuổi linh dược.",
    "intro": "Khi biết linh dược không dễ kiếm bên ngoài, Hàn Lập phải cân nhắc việc vào cấm địa. Những chương ở giữa cho thấy anh chuẩn bị ra sao: tìm hiểu cách vào, ra phường thị xem pháp khí và đem dược liệu đi định giá.",
    "scope": "Có tiết lộ chương 160–164 của nguyên tác Vong Ngữ; chưa kể kết quả chuyến vào cấm địa.",
    "next": {"href": "/bo-truyen/pham-nhan-tu-tien/phu-bao-va-thanh-giao-ky/", "text": "Phù bảo và Thanh Giao Kỳ"},
    "sections": [
      {
        "id": "dieu-kien-vao-cam-dia",
        "title": "Vào cấm địa cần những điều kiện nào?",
        "chapters": [
          160
        ],
        "body": "Ngô Phong cảnh báo Hàn Lập không thể tự tìm đến rồi bước vào bất kỳ lúc nào. Muốn vào phải chờ đúng thời điểm, đến đúng nơi và có các trưởng lão của môn phái giúp. Lời giải thích ở chương 160 phân biệt hai trở ngại: tiếp cận cấm địa và đối mặt với hiểm nguy khi đã ở bên trong.",
        "related": {
          "href": "/nhan-vat/ngo-phong/",
          "text": "Hồ sơ Ngô Phong"
        }
      },
      {
        "id": "vi-sao-han-lap-tham-gia",
        "title": "Vì sao Hàn Lập vẫn chọn thử sức?",
        "chapters": [
          160,
          161
        ],
        "body": "Biết nơi có dược liệu chưa đủ để Hàn Lập quyết định. Sang chương 161, anh quay lại kho hỏi thêm, xác nhận vừa có nguy hiểm vừa khó tìm các vị cần thiết ở ngoài cấm địa. Khi đó anh mới chấp nhận đánh đổi an toàn trước mắt để giữ cơ hội Trúc Cơ. Hai chương phân biệt lời cảnh báo của Ngô Phong với lần Hàn Lập tự kiểm tra."
      },
      {
        "id": "ai-trong-coi-phuong-thi",
        "title": "Phường thị Hoàng Phong Cốc do ai buôn bán?",
        "chapters": [
          162
        ],
        "body": "Phường thị là một phố chạy theo hướng bắc–nam. Hoàng Phong Cốc có cơ sở ở đó, nhưng đệ tử của cốc không tự trông coi mọi cửa hàng: nhiều chỗ được cho các gia tộc tu luyện và tán tu thuê. Ngoài hàng bán phù, pháp khí và nguyên liệu còn có tiệm sách bán pháp thuật sơ cấp. Đây là nơi giao dịch, không phải kho nội môn mà Hàn Lập đến tra đan phương."
      },
      {
        "id": "phap-khi-cong-va-thu",
        "title": "Hai pháp khí công và thủ mà chủ tiệm giới thiệu",
        "chapters": [
          163
        ],
        "body": "Điền chưởng quầy giới thiệu hai món có vai trò khác nhau: bộ lưỡi đao ánh vàng dùng một đao mẹ điều khiển tám đao con, còn khiên sắt sẫm màu có trận pháp để xoay theo hướng cần che chắn. Chương 163 là cảnh mở hộp giới thiệu hàng; việc một món được trưng ra chưa đủ để nói Hàn Lập đã mua món đó."
      },
      {
        "id": "dinh-tuoi-linh-duoc",
        "title": "Ai kiểm tuổi linh dược đem ra mặc cả?",
        "chapters": [
          164
        ],
        "body": "Điền chưởng quầy nghi mẫu nấm mà Hàn Lập mang theo đã đủ ngàn năm nhưng vẫn nhờ Đinh trưởng lão xem lại. Người được mời đối chiếu dáng, màu, vân và mùi; Hàn Lập đã biết tuổi mẫu vì chính anh thúc nó trưởng thành. Bản Anh gọi mẫu này là Yellow Essence Mushroom, không phải Chalcedony Mushroom mà anh hỏi ở chương 160."
      }
    ]
  },
  {
    "slug": "phu-bao-va-thanh-giao-ky",
    "title": "Kim Quang Chuyên, kiếm phù xám và Thanh Giao Kỳ",
    "description": "Phân biệt phù bảo Kim Quang Chuyên ở Vạn Bảo Lâu, kiếm phù xám của Hàn Lập và Thanh Giao Kỳ của Lục sư huynh.",
    "intro": "Một món được đưa ra để đổi lấy linh dược, một món cháy thành tro sau trận đấu, còn món thứ ba là chiến lợi phẩm. Đọc theo từng vật để khỏi lẫn hai tấm phù bảo với lá cờ.",
    "scope": "Có tiết lộ chương 164–170 của nguyên tác Vong Ngữ.",
    "next": {
      "href": "/bo-truyen/pham-nhan-tu-tien/truoc-huyet-sac-thi-luyen/",
      "text": "Hàn Lập trước Huyết Sắc Thí Luyện"
    },
    "sections": [
      {
        "id": "kim-quang-chuyen",
        "title": "Kim Quang Chuyên ở Vạn Bảo Lâu",
        "chapters": [
          164,
          165
        ],
        "body": "Điền chưởng quầy giới thiệu Kim Quang Chuyên như một phù bảo còn mới để đổi lấy linh dược ngàn năm. Việc ông nói cửa hàng phải bỏ giá cao mua từ một tiểu gia tộc là lời của người bán trong lúc thương lượng. Đây không phải kiếm phù xám mà Hàn Lập mang sẵn.",
        "related": {
          "href": "/nhan-vat/dien-chuong-quay/",
          "text": "Hồ sơ Điền chưởng quầy"
        }
      },
      {
        "id": "kiem-phu-xam",
        "title": "Tấm kiếm phù xám của Hàn Lập",
        "chapters": [
          168,
          170
        ],
        "body": "Ở chương 168, Hàn Lập lấy ra tấm phù bảo mang hình kiếm nhỏ màu xám. Khi trận đấu kết thúc, thanh kiếm lớn thu lại thành tấm phù trước khi hóa tro. Chi tiết đó cho thấy thanh kiếm xuất hiện trong trận là hình thái do phù bảo tạo ra, không phải một thanh kiếm riêng."
      },
      {
        "id": "thanh-giao-ky",
        "title": "Thanh Giao Kỳ thuộc về ai?",
        "chapters": [
          168,
          169,
          170
        ],
        "body": "Trong trận, người dùng Thanh Giao Kỳ là Lục sư huynh. Lá cờ phát ra phong nhận; về sau giao long xanh do nó hiện ra đối đầu với thanh kiếm lớn. Sau trận, chương 170 nhắc đến chính lá cờ như chiến lợi phẩm của Hàn Lập. Trước và sau trận, chủ sở hữu không phải cùng một người."
      },
      {
        "id": "phu-bao-can-uy-nang",
        "title": "Vì sao thắng trận mà vẫn mất kiếm phù?",
        "chapters": [
          169,
          170
        ],
        "body": "Trận giằng co buộc cả hai rút linh thạch để bù pháp lực. Nhưng phần uy năng còn lại của tấm kiếm phù là chuyện khác: nó đã không còn nhiều từ đầu trận và bị dùng hết. Hàn Lập thắng nhưng không thể giữ tấm phù cho lần sau."
      }
    ]
  },
  {
    "slug": "truoc-huyet-sac-thi-luyen",
    "title": "Hàn Lập trước Huyết Sắc Thí Luyện: tập hợp và chuẩn bị",
    "description": "Tra chương tập hợp ở biên giới, chuyện Long Lân Quả, linh thạch phát trước khi vào cấm địa và lời rủ của Hướng sư huynh.",
    "intro": "Đoạn trước khi vào cấm địa có bốn mốc dễ tìm: nơi đệ tử tập hợp, cuộc hỏi chuyện của Vương sư thúc, lần nhận trang bị và lời rủ của đồng môn.",
    "scope": "Có tiết lộ chương 172–175 của nguyên tác Vong Ngữ. Số chương theo bản dịch Wuxiaworld.",
    "next": {"href": "/bo-truyen/pham-nhan-tu-tien/vu-cuoc-huyet-sac-thi-luyen/", "text": "Vụ cược Huyết Sắc Thí Luyện"},
    "sections": [
      {
        "id": "noi-tap-trung",
        "title": "Đoàn Hoàng Phong Cốc tập hợp ở đâu?",
        "chapters": [
          172
        ],
        "body": "Chương 172 mở ở một ngọn núi hoang phía bắc địa phận Kiến Châu, gần ranh giới Việt Quốc và Nguyên Vũ quốc. Đệ tử áo vàng đã đứng thành hàng; trong nhóm trưởng bối có Vương sư thúc, người từng đưa Hàn Lập nhập môn. Đây là cảnh tập hợp, chưa phải cảnh tiến vào cấm địa."
      },
      {
        "id": "long-lan-qua",
        "title": "Long Lân Quả trong lời Hàn Lập kể",
        "chapters": [
          173
        ],
        "body": "Khi được hỏi vì sao tiến cảnh nhanh, Hàn Lập kể chuyện hồi nhỏ từng ăn nhầm quả lạ và mượn truyền thuyết Long Lân Quả để giải thích. Chương này cho biết anh đã chuẩn bị câu chuyện từ trước. Không nên lấy lời anh nói với Vương sư thúc làm bằng chứng rằng anh đã ăn quả đó."
      },
      {
        "id": "linh-thach-trung-pham",
        "title": "Hàn Lập chọn linh thạch hệ gì?",
        "chapters": [
          174
        ],
        "body": "Sau lời động viên của chưởng môn Chung Linh Đạo, đệ tử được chọn linh thạch trung phẩm. Hàn Lập lấy viên màu xanh thuộc thủy hệ vì đã có loại thổ và hỏa. Chương này phân biệt lúc chọn linh thạch với lúc lấy pháp khí từ túi trữ vật."
      },
      {
        "id": "huong-su-huynh-truoc-cam-dia",
        "title": "Cuộc gặp Hướng sư huynh trước khi vào cấm địa",
        "chapters": [
          175
        ],
        "body": "Hai đồng môn đến tìm Hàn Lập, một người lớn tuổi, người kia trông còn non kinh nghiệm. Hàn Lập nhận thấy cả hai cùng ở tầng mười một như mình. Hướng sư huynh mở lời bằng cách hỏi anh đã tính gì cho chuyến vào cấm địa ngày hôm sau; cuộc gặp này xảy ra trước khi bắt đầu thí luyện."
      }
    ]
  },
  {
    "slug": "vu-cuoc-huyet-sac-thi-luyen",
    "title": "Vụ cược Huyết Sắc Thí Luyện: nội đan Huyết Tuyến Giao và Vô Hình Châm",
    "description": "Tra mốc Huyết Sắc Thí Luyện về nội đan Huyết Tuyến Giao, phù bảo Vô Hình Châm, lời hứa thu đồ đệ và số linh dược lúc phân thắng thua.",
    "intro": "Trước khi đệ tử vào cấm địa hái thuốc, các trưởng bối đã có một vụ cược riêng. Cần tách món họ đem cược, lời hứa với môn hạ và linh dược được mang ra lúc phân thắng thua.",
    "scope": "Có tiết lộ các chương 176–178 và 211, theo số chương bản dịch Wuxiaworld của nguyên tác Vong Ngữ.",
    "next": {
      "href": "/bo-truyen/pham-nhan-tu-tien/the-le-vu-cuoc-va-than-chu/",
      "text": "Thể lệ vụ cược và Thiên Nguyệt Thần Chu"
    },
    "sections": [
      {
        "id": "noi-dan-huyet-tuyen-giao",
        "title": "Món cược khiến Lý Hóa Nguyên đổi ý",
        "chapters": [
          176
        ],
        "body": "Lý Hóa Nguyên ban đầu không muốn cược lại với Phù Vân Tử. Ông đổi ý khi vị đạo sĩ đưa ra nội đan của Huyết Tuyến Giao (血线蛟). Nguyên văn tả viên nội đan màu trắng có vân máu. Bản Anh dễ khiến người đọc hiểu thành máu lấy từ nội đan; ở đây Huyết Tuyến Giao là tên loài. Phù Vân Tử dùng triển vọng tăng tu vi cho Ngân Giáp Giác Mãng để thuyết phục đối phương, chứ cảnh này chưa cho thấy con mãng đã dùng nội đan.",
        "originalSource": {"href": "https://www.webnovel.com/book/22305390000123802/95801088080771204", "text": "Nguyên văn chương 176"}
      },
      {
        "id": "phu-bao-vo-hinh-cham",
        "title": "Phù bảo Vô Hình Châm khó phòng ở điểm nào?",
        "chapters": [
          177
        ],
        "body": "Chương 177 phân biệt món bảo vật chế từ tinh hoa ngũ kim với phù bảo mang uy năng của nó. Thứ khiến những người cược chú ý là khả năng ra đòn khó nhận ra ngay cả khi chỉ là phù bảo. Đoạn này kể về lý do món cược có giá; không phải cảnh Hàn Lập nhận hoặc sử dụng Vô Hình Châm."
      },
      {
        "id": "loi-hua-thu-do-de",
        "title": "Cơ hội bái sư khiến Hàn Lập do dự",
        "chapters": [
          178
        ],
        "body": "Hàn Lập thấy có thầy chỉ dẫn sẽ đỡ lần mò trên đường tu luyện. Điều khiến anh chùn lại là phải ở gần một trưởng bối có thể nhận ra anh đang giấu chuyện. Sự do dự ở đây xuất phát từ cái giá của việc bị chú ý, không phải vì anh cho rằng bái sư chẳng có ích.",
        "related": {
          "href": "/nhan-vat/ly-hoa-nguyen/",
          "text": "Hồ sơ Lý Hóa Nguyên"
        }
      },
      {
        "id": "linh-duoc-luc-phan-thang-thua",
        "title": "Đống linh dược của Hàn Lập ở chương phân thắng thua",
        "chapters": [
          211
        ],
        "body": "Mốc để tìm đoạn này là lúc linh dược xuất hiện dưới chân Hàn Lập trước mặt những người còn lại. Phù Vân Tử đang cười thì sững lại, còn Lý Hóa Nguyên từ ngạc nhiên chuyển sang mừng rỡ. Đây là cảnh nhìn thấy phần linh dược mang ra, khác với cuộc thương lượng món cược ở chương 176."
      }
    ]
  },
  {
    "slug": "vao-cam-dia-huyet-sac",
    "title": "Hàn Lập vừa vào cấm địa Huyết Sắc Thí Luyện",
    "description": "Tra các chương đầu trong cấm địa: cảnh các phái mở lối, Hắc Long Đàm, đệ tử Linh Thú Sơn, túi trữ vật biến mất và đường hẹp vào khu trung tâm.",
    "intro": "Hàn Lập có thể nhìn quanh để đánh giá đối thủ trước khi qua cửa, nhưng khi vào trong anh phải tự xác định vị trí. Các mốc dưới đây giúp tìm lại những nơi và những dấu hiệu anh gặp ở đoạn đầu.",
    "scope": "Có tiết lộ chương 179–183 và 185 nguyên tác Vong Ngữ. Không dùng tình tiết riêng của hoạt hình.",
    "next": {
      "href": "/bo-truyen/pham-nhan-tu-tien/phap-khi-va-duong-vao-trung-tam/",
      "text": "Pháp khí và đường vào khu trung tâm"
    },
    "sections": [
      {
        "id": "cac-phai-mo-loi-cam-dia",
        "title": "Ai bàn cách mở lối vào cấm địa?",
        "chapters": [
          179
        ],
        "body": "Việc mở lối được bàn giữa những người dẫn đoàn các phái. Đệ tử chờ ở ngoài, còn Hàn Lập tranh thủ để ý những người đã ở đỉnh tầng mười ba. Đây là hai việc diễn ra cùng lúc: trưởng bối lo cửa vào, người dự thi lo xem sẽ phải giáp mặt ai."
      },
      {
        "id": "hac-long-dam",
        "title": "Hắc Long Đàm: cảnh mở đầu sau khi vào trong",
        "chapters": [
          180
        ],
        "body": "Dấu hiệu nhận ra đoạn Hắc Long Đàm là đất xám mục, vũng bùn sủi và cỏ đỏ thấp dưới chân. Hàn Lập nhìn quanh tìm người trước khi quan sát kỹ địa hình. Anh không thấy ai gần đó, nhưng vẫn cầm một lá phù và bộ đao để đề phòng. Khoảng trống trước mắt chưa đủ để anh coi nơi này đã an toàn."
      },
      {
        "id": "hai-de-tu-linh-thu-son",
        "title": "Hai đệ tử Linh Thú Sơn gặp nhau bằng cách nào?",
        "chapters": [
          181
        ],
        "body": "Hai đồng môn tự nhận gặp may vì bị đưa tới cùng chỗ. Người lớn tuổi hơn muốn đi về khu trung tâm thay vì ở lại chờ người đi qua. Chi tiết này giúp phân biệt nhóm tình cờ ở cạnh nhau sau khi vào với một nhóm đã chủ động chọn điểm tập hợp."
      },
      {
        "id": "tui-tru-vat-bien-mat",
        "title": "Túi trữ vật biến mất báo hiệu còn người khác",
        "chapters": [
          182
        ],
        "body": "Hàn Lập lục hai thi thể đến lần thứ hai mà vẫn không thấy túi trữ vật. Anh suy ra từng có người khác đến trước. Việc kẻ ấy còn rình gần đó hay đã đi là hai khả năng anh cân nhắc, chưa phải kết luận của người kể."
      },
      {
        "id": "loi-hep-vao-khu-trung-tam",
        "title": "Lối hẹp giữa hai vách đá dẫn vào trung tâm",
        "chapters": [
          183
        ],
        "body": "Bản Anh gọi khu này là Skyline. Lối bộ về phía trung tâm bị kẹp giữa hai vách dốc. Hàn Lập không coi việc trèo vách hoặc bay qua bằng pháp khí là một đường tắt an toàn. Đây là đoạn về chướng ngại trên đường, không phải cửa các môn phái mở lúc đầu."
      },
      {
        "id": "cao-thu-tranh-giao-dau-som",
        "title": "Vì sao những người ngang sức chưa giao đấu?",
        "chapters": [
          185
        ],
        "body": "Chương 185 kể hai cảnh trái ngược: người mạnh xuống tay với kẻ yếu thường hơn khi đến gần trung tâm, nhưng những người ngang sức có lúc nhìn thấy nhau rồi bỏ qua. Họ chưa muốn trả giá cho một cuộc đấu cân sức vào thời điểm đó; việc tránh mặt nhau không có nghĩa là họ đã kết minh."
      }
    ]
  },
  {
  "slug": "the-le-vu-cuoc-va-than-chu",
  "title": "Huyết Sắc Thí Luyện: thể lệ vụ cược và Thiên Nguyệt Thần Chu",
  "description": "Thể lệ so linh dược, hai khối thiết tinh trong vụ cược và chiếc Thiên Nguyệt Thần Chu của Yểm Nguyệt Tông ở chương 176–178.",
  "intro": "Vụ cược giữa các trưởng bối không đồng nhất với luật vào cấm địa. Các chương 176 và 178 còn cho biết món đặt cược đối ứng và cách Yểm Nguyệt Tông xuất hiện.",
  "scope": "Có tiết lộ chương 176 và 178 của nguyên tác Vong Ngữ.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/vao-cam-dia-huyet-sac/",
    "text": "Hàn Lập vừa vào cấm địa"
  },
  "sections": [
    {
      "id": "hai-khoi-thiet-tinh",
      "title": "Hai khối thiết tinh là món cược đối ứng nào?",
      "chapters": [
        176
      ],
      "body": "Phù Vân Tử không đòi giao một pháp bảo có sẵn. Nếu thắng, ông muốn Lý Hóa Nguyên tinh luyện thêm hai khối thiết tinh cùng kích cỡ trong vòng hai mươi năm. Chân Hỏa của Lý Hóa Nguyên nổi tiếng tinh thuần, nên đối phương nhắm vào khả năng luyện vật liệu của ông. Món cược này khác nội đan Huyết Tuyến Giao ở phía đạo sĩ.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801088080771204",
        "text": "Nguyên văn chương 176"
      },
      "related": {
        "href": "/nhan-vat/phu-van-tu/",
        "text": "Hồ sơ Phù Vân Tử"
      }
    },
    {
      "id": "the-le-so-thanh-tich",
      "title": "Thể lệ so thành tích hái thuốc trong vụ cược",
      "chapters": [
        176
      ],
      "body": "Hai người thống nhất xét số linh dược trước, sau đó chất lượng và số người còn sống rời khỏi cấm địa. Khi Khung lão quái tham gia, ông đặt điều kiện: tổng thành tích của hai môn phái kia vượt Yểm Nguyệt Tông thì ông thua, sau đó hai bên tự phân thắng bại. Đây là thể lệ vụ cược cụ thể giữa trưởng bối, không phải quy định chung cho mọi lần Huyết Sắc Thí Luyện.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801088080771204",
        "text": "Nguyên văn chương 176"
      }
    },
    {
      "id": "thien-nguyet-than-chu",
      "title": "Thiên Nguyệt Thần Chu là gì?",
      "chapters": [
        178
      ],
      "body": "Thiên Nguyệt Thần Chu là chiếc thuyền bằng ngọc xanh đưa đoàn Yểm Nguyệt Tông tới nơi tập hợp. Chương 178 tả thân thuyền trang trí rồng phượng bằng vàng, bên ngoài có một lớp quang tráo màu trắng. Khi hạ xuống, quang tráo được thu lại. Đây là phương tiện đi lại trong cảnh này, không phải tên pháp khí công kích của đệ tử trong cấm địa.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801088080902276",
        "text": "Nguyên văn chương 178"
      },
      "related": {
        "href": "/nhan-vat/nghe-thuong-tien-tu/",
        "text": "Hồ sơ Nghê Thường tiên tử"
      }
    }
  ]
},
  {
  "slug": "phap-khi-va-duong-vao-trung-tam",
  "title": "Pháp khí ở Huyết Sắc Thí Luyện và đường vào khu trung tâm",
  "description": "Tra thủy tinh cầu, Phi Thiên Thuẫn so với Hoàng La Tán, cách dùng Đạp Vân Ngoa và lý do đệ tử yếu ẩn nấp trong cấm địa.",
  "intro": "Từ cuộc chạm trán gần cây lớn đến lúc Hàn Lập tìm khu trung tâm, có những pháp khí với chức năng rất khác nhau. Việc nhìn đúng công dụng giúp phân biệt tên đồ và tình thế của người dùng.",
  "scope": "Có tiết lộ chương 187, 189–190 và 192 của nguyên tác Vong Ngữ.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/dia-hinh-va-linh-duoc-cam-dia/", "text": "Địa hình khu trung tâm và linh dược"
  },
  "sections": [
    {
      "id": "thuy-tinh-cau",
      "title": "Thủy tinh cầu màu hồng làm hỏng pháp khí",
      "chapters": [
        187
      ],
      "body": "Trong cuộc đấu với nữ tu áo trắng, người nữ áo vàng cảnh báo Hàn Lập rằng thủy tinh cầu hồng có khả năng ăn mòn pháp khí đối thủ; các đồ của cô đã bị phá bằng cách ấy. Đây là lời cảnh báo trong trận, không đồng nghĩa mọi pháp bảo đều bị phá vô điều kiện."
    },
    {
      "id": "phi-thien-thuan-hoang-la-tan",
      "title": "Phi Thiên Thuẫn và Hoàng La Tán khác nhau ra sao?",
      "chapters": [
        189
      ],
      "body": "Hoàng La Tán tạo hộ quang bao quanh Phong Nhạc và hất văng các kim nhận. Phi Thiên Thuẫn của Hàn Lập kém hơn về sức che chắn và phạm vi, nhưng di chuyển linh hoạt để cản tiểu đao theo nhiều hướng. Sự khác nhau nằm ở khả năng bảo vệ toàn thân so với việc đưa khiên tới chỗ cần chắn, chứ không chỉ giá trị của món đồ.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801092376508547",
        "text": "Nguyên văn chương 189"
      },
      "related": {
        "href": "/nhan-vat/phong-nhac/",
        "text": "Hồ sơ Phong Nhạc"
      }
    },
    {
      "id": "dap-van-ngoa-va-than-phap",
      "title": "Đạp Vân Ngoa có phải pháp khí tàng hình?",
      "chapters": [
        190
      ],
      "body": "Không. Mang đôi ủng đen vào giúp Hàn Lập đi nhanh hơn. Phối hợp với La Yên Bộ và Ngự Phong Quyết, anh có thể tăng tốc tới mức mắt thường nhất thời không theo kịp. Sức chịu đựng của thân thể chỉ cho phép duy trì trạng thái ấy trong thời gian rất ngắn; hiệu ứng giống biến mất xuất phát từ tốc độ.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801092376639619",
        "text": "Nguyên văn chương 190"
      }
    },
    {
      "id": "an-nap-hay-tien-vao-trung-tam",
      "title": "Vì sao một số đệ tử ẩn nấp thay vì vào trung tâm?",
      "chapters": [
        192
      ],
      "body": "Các tu sĩ yếu còn sống hiểu rằng tranh đoạt thêm sẽ rất nguy hiểm, nên một số chọn che giấu dấu vết và đợi thời hạn thí luyện. Hàn Lập không thể chọn cách đó: anh cần ba loại dược liệu chính để luyện Trúc Cơ Đan. Mục tiêu hái thuốc giải thích vì sao anh vẫn đi tới vách đá quanh khu trung tâm."
    }
  ]
},
  {
  "slug": "dia-hinh-va-linh-duoc-cam-dia",
  "title": "Địa hình khu trung tâm Huyết Sắc Thí Luyện và cách tìm linh dược",
  "description": "Tra cứu cấu trúc khu trung tâm cấm địa, núi vòng sương mù, bản đồ linh dược, phẩm cấp pháp khí và Nguyệt Quang Thạch.",
  "intro": "Khi vượt qua tường đá, Hàn Lập không còn tìm linh dược theo cách đi ngẫu nhiên. Tư liệu của người đi trước giúp anh chọn nơi cần tới, còn pháp khí và vật dụng chi phối khả năng thám hiểm.",
  "scope": "Có tiết lộ chương 194–197. Căn cứ các đoạn nguyên tác đã đối chiếu; không suy đoán những vùng chưa được mô tả.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/tu-hau-hoa-va-yeu-thu-cam-dia/",
    "text": "Tử Hầu Hoa và yêu thú trong cấm địa"
  },
  "sections": [
    {
      "id": "tuong-da-va-ba-lop",
      "title": "Cấu trúc khu trung tâm cấm địa",
      "chapters": [
        194
      ],
      "body": "Theo tư liệu Hàn Lập đọc được, khu trung tâm chiếm khoảng một phần ba cấm địa, có tường đá bao quanh và bốn cửa đồng. Từ ngoài vào, người đi trước phân biệt ba lớp. Đây là mô tả địa hình, không phải bản đồ chính xác theo tỷ lệ hoặc sơ đồ của bản hoạt hình.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672229507",
        "text": "Nguyên văn chương 194"
      }
    },
    {
      "id": "vuon-ngoai-va-nui-vong",
      "title": "Linh dược quý mọc ở lớp nào?",
      "chapters": [
        194
      ],
      "body": "Lớp ngoài có nhiều cây hoa hiếm nhưng phần lớn chỉ thích hợp thưởng ngoạn. Lớp thứ hai là dãy núi hình vòng, thường xuyên có sương mù; linh dược có thể xuất hiện trong hang, khe núi hoặc công trình đá. Ba vị thuốc chính của Trúc Cơ Đan nằm ở lớp này.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672229507",
        "text": "Nguyên văn chương 194"
      }
    },
    {
      "id": "ban-do-linh-duoc",
      "title": "Vì sao đệ tử trao đổi bản đồ linh dược?",
      "chapters": [
        194
      ],
      "body": "Vị trí linh dược được ghi lại qua những lần thí luyện trước. Một bản đồ riêng lẻ có thể không bao quát khu vực người mang nó đi tới. Vì vậy, thêm tư liệu địa điểm có giá trị hơn chỉ biết tên cây thuốc.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672229507",
        "text": "Nguyên văn chương 194"
      },
      "related": {
        "href": "/nhan-vat/chung-ngo/",
        "text": "Hồ sơ Chung Ngô"
      }
    },
    {
      "id": "pham-cap-phap-khi",
      "title": "Pháp khí thượng phẩm và đỉnh cấp trong cấm địa",
      "chapters": [
        195
      ],
      "body": "Khi kiểm tra chiến lợi phẩm, Hàn Lập đếm được 23 pháp khí từ năm túi trữ vật: năm hạ phẩm, bảy trung phẩm, mười một thượng phẩm và không có món đỉnh cấp. Chương này còn giải thích rằng ngay cả đệ tử tinh nhuệ cũng không dễ sở hữu nhiều pháp khí đỉnh cấp. Không nên lấy trang bị của Phong Nhạc làm chuẩn chung.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672278658",
        "text": "Nguyên văn chương 195"
      },
      "related": {
        "href": "/nhan-vat/phong-nhac/",
        "text": "Hồ sơ Phong Nhạc"
      }
    },
    {
      "id": "nguyet-quang-thach",
      "title": "Nguyệt Quang Thạch dùng để làm gì?",
      "chapters": [
        197
      ],
      "body": "Trong hang tối, Hàn Lập lấy Nguyệt Quang Thạch lớn cỡ quả trứng để chiếu sáng. Ánh sáng giúp nhìn đường nhưng cũng làm lộ vị trí của người cầm. Đây là vật phát sáng hỗ trợ thám hiểm, khác với việc tạo hộ tráo bảo vệ thân thể.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672622722",
        "text": "Nguyên văn chương 197"
      }
    }
  ]
},
  {
  "slug": "tu-hau-hoa-va-yeu-thu-cam-dia",
  "title": "Tử Hầu Hoa, yêu thú và pháp khí trong khu trung tâm cấm địa",
  "description": "Tra cứu Tử Hầu Hoa, Thanh Linh Tán, Lạc Trần Châu, Bích Thủy Ngạc và Âm Dương Khiên Dẫn Thuật theo nguyên tác.",
  "intro": "Tài nguyên trong khu trung tâm thường đi cùng yêu thú hoặc đối thủ tranh đoạt. Các khái niệm dưới đây giải thích tên thuốc, pháp khí và bí thuật xuất hiện ở những cảnh riêng biệt.",
  "scope": "Có tiết lộ chương 198–200 nguyên tác Vong Ngữ, chỉ ghi công dụng và sự kiện đã xác minh.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/ngan-kiem-va-thach-dien-cam-dia/",
    "text": "Ngân kiếm và thạch điện cấm địa"
  },
  "sections": [
    {
      "id": "tu-hau-hoa",
      "title": "Tử Hầu Hoa được Hàn Lập thu ở đâu?",
      "chapters": [
        198
      ],
      "body": "Sau cuộc chạm trán cự ngô công, Hàn Lập trở lại gian đá lấy những cây Tử Hầu Hoa. Anh giữ cả phần đá tím dưới rễ rồi cất chúng trong hộp ngọc. Chi tiết này xác định nơi tìm thấy và cách bảo quản trong chuyến đi; không phải hướng dẫn trồng dược liệu ngoài đời.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672753793",
        "text": "Nguyên văn chương 198"
      }
    },
    {
      "id": "thanh-linh-tan",
      "title": "Thanh Linh Tán có tác dụng gì trong hang?",
      "chapters": [
        198
      ],
      "body": "Khi trở ra, mùi từ máu độc của yêu thú khiến Hàn Lập thấy choáng. Anh dùng một ít Thanh Linh Tán và cảm giác khó chịu giảm đi. Chỉ từ tình tiết này không thể kết luận thuốc giải được mọi loại độc trong truyện.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672753793",
        "text": "Nguyên văn chương 198"
      }
    },
    {
      "id": "lac-tran-chau",
      "title": "Lạc Trần Châu gắn với Mã Vân Long ra sao?",
      "chapters": [
        199
      ],
      "body": "Một đạo sĩ nhận ra Lạc Trần Châu là pháp khí từng làm nên danh tiếng của Mã Vân Long ở Thiên Khuyết Bảo. Vì thế ông suy đoán người trẻ đang cầm châu có quan hệ với Mã Vân Long và khuyên đồng bạn tránh gây chuyện. Truyện ở đoạn này không xác định chính xác quan hệ giữa hai người.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672835713",
        "text": "Nguyên văn chương 199"
      },
      "related": {
        "href": "/nhan-vat/ma-van-long/",
        "text": "Hồ sơ Mã Vân Long"
      }
    },
    {
      "id": "bich-thuy-ngac",
      "title": "Bích Thủy Ngạc trú ở đâu?",
      "chapters": [
        200
      ],
      "body": "Trong lời báo của đệ tử Yểm Nguyệt Tông, Bích Thủy Ngạc là yêu thú đỉnh cấp sống trong đầm nước xanh. Trên các tảng đá giữa đầm có những cây giống linh chi. Một lần hái thuốc trước đã có đệ tử môn phái này mất mạng tại đây.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672901249",
        "text": "Nguyên văn chương 200"
      }
    },
    {
      "id": "am-duong-khien-dan-thuat",
      "title": "Âm Dương Khiên Dẫn Thuật của Yểm Nguyệt Tông",
      "chapters": [
        200
      ],
      "body": "Đoàn đệ tử được lệnh phối hợp theo từng cặp bằng bí thuật hợp kích Âm Dương Khiên Dẫn. Người chỉ huy đánh giá uy lực hợp kích có thể ngang một đòn toàn lực của tu sĩ Trúc Cơ. Đây là đánh giá trong cảnh chuẩn bị đối phó Bích Thủy Ngạc, không phải xác nhận mỗi đệ tử đã Trúc Cơ.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096672901249",
        "text": "Nguyên văn chương 200"
      }
    }
  ]
},
  {
  "slug": "ngan-kiem-va-thach-dien-cam-dia",
  "title": "Ngân kiếm Cự Kiếm Môn, Thanh Ngưng Kính và thạch điện",
  "description": "Tra cứu ngân kiếm, Kim Phù Tử Mẫu Nhận, Thanh Ngưng Kính, Thanh Thạch Điện và Chu Tước Hoàn trong Huyết Sắc Thí Luyện.",
  "intro": "Không phải pháp khí cùng phẩm cấp đều có sức mạnh ngang nhau. Những cảnh từ cuộc chạm trán với đệ tử Cự Kiếm Môn đến thạch điện cho thấy hạn chế của trang bị và sự khác biệt giữa pháp khí với pháp bảo.",
  "scope": "Tiết lộ tình tiết chương 202–205 nguyên tác Vong Ngữ, đối chiếu thêm chương 186. Không dựa trên bản hoạt hình.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/mac-giao-va-ket-thuc-thi-luyen/",
    "text": "Mặc Giao và kết thúc thí luyện"
  },
  "sections": [
    {
      "id": "ngan-kiem-cu-kiem-mon",
      "title": "Ngân kiếm của đệ tử Cự Kiếm Môn",
      "chapters": [
        202
      ],
      "body": "Thanh cự kiếm có khả năng xoay thành một vòng bạc và thu hút các pháp khí xung quanh. Hàn Lập phát hiện hai pháp khí thượng phẩm của mình bị kéo vào và phá hủy. Tên riêng của thanh kiếm chưa được xác định ở đoạn đối chiếu.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096673065089",
        "text": "Nguyên văn chương 202"
      }
    },
    {
      "id": "kim-phu-tu-mau-nhan",
      "title": "Giới hạn của Kim Phù Tử Mẫu Nhận",
      "chapters": [
        202
      ],
      "body": "Bảy lưỡi tử nhận được điều khiển để phòng thủ, nhưng không giữ nổi ưu thế trước cự kiếm. Trong suy nghĩ của Hàn Lập, bộ nhận thuộc loại đỉnh cấp thông thường; các pháp khí cùng cấp vẫn có thể chênh lệch đáng kể về uy lực.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801096673065089",
        "text": "Nguyên văn chương 202"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hồ sơ Hàn Lập"
      }
    },
    {
      "id": "thanh-ngung-kinh",
      "title": "Thanh Ngưng Kính (青凝镜) giữ pháp khí ra sao?",
      "chapters": [
        186,
        203
      ],
      "body": "Sau trận giao chiến, Hàn Lập thu hồi ánh sáng xanh của gương và giải thoát cự kiếm cùng các kim nhận. Trước đó, ở chương 186, một đồng môn đã mô tả phạm vi tác động và thời hạn sử dụng của loại gương này; không nên hiểu khả năng giữ vật là vĩnh viễn.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801100968114305",
        "text": "Nguyên văn chương 203"
      }
    },
    {
      "id": "thach-dien-thanh-thach",
      "title": "Thạch điện đá xanh ở núi vòng",
      "chapters": [
        204
      ],
      "body": "Điện nằm trong một vùng trũng bị bao bọc bởi đá lớn, có cổng nhỏ so với quy mô công trình. Khi thử công kích một phiến đá, Hàn Lập thấy pháp khí bị bật ra. Anh nghi cơ chế bảo hộ đặc biệt và định rời đi; đoạn này chưa xác nhận nguồn gốc công trình.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801100968147073",
        "text": "Nguyên văn chương 204"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/dia-hinh-va-linh-duoc-cam-dia/",
        "text": "Địa hình và linh dược cấm địa"
      }
    },
    {
      "id": "chu-tuoc-hoan",
      "title": "Chu Tước Hoàn (朱雀环) là pháp bảo hay pháp khí?",
      "chapters": [
        205
      ],
      "body": "Sư tổ Yểm Nguyệt Tông sử dụng vòng lớn phát hỏa quang và ngưng tụ nhiều quả cầu nhiệt. Hàn Lập căn cứ uy lực và khả năng điều khiển nó để nhận ra đây là pháp bảo, dù pháp lực người sử dụng tại thời điểm ấy chỉ thể hiện gần đỉnh Luyện Khí.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801100968343681",
        "text": "Nguyên văn chương 205"
      },
      "related": {
        "href": "/nhan-vat/nam-cung-uyen/",
        "text": "Hồ sơ Nam Cung Uyển"
      }
    }
  ]
},
  {
  "slug": "mac-giao-va-ket-thuc-thi-luyen",
  "title": "Mặc Giao, pháp lực tạm thời và thời điểm kết thúc Huyết Sắc Thí Luyện",
  "description": "Tra cứu cấp bậc Mặc Giao, sự hao tổn linh lực của phù bảo, pháp lực tạm thời, thời hạn rời cấm địa và Bích Quang Đao.",
  "intro": "Đoạn cuối thí luyện không chỉ liên quan tới số linh dược thu được. Yêu thú biến đổi cấp bậc, việc thoát khỏi cấm địa và lễ bái sư cũng giúp phân biệt những trạng thái tu luyện dễ bị nhầm.",
  "scope": "Tiết lộ chương 206, 207, 209, 210 và 212 nguyên tác Vong Ngữ; không suy diễn phần chưa có nguồn đọc.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/truc-co-va-thanh-nguyen-kiem-quyet/",
    "text": "Trúc Cơ và Thanh Nguyên Kiếm Quyết"
  },
  "sections": [
    {
      "id": "mac-giao-tien-hoa",
      "title": "Mặc Giao tiến hóa tới cấp nào?",
      "chapters": [
        206
      ],
      "body": "Mặc Giao trong lòng đất chuyển sang dạng giao, xuất hiện sừng và móng. Sư tổ Yểm Nguyệt Tông nhận định nó đã tiến đến yêu thú cấp hai, sức mạnh tương đương tu sĩ Trúc Cơ trung kỳ. Đây là đánh giá cụ thể cho yêu thú ở cảnh này, không phải bảng quy đổi mọi chủng loại.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801100968409217",
        "text": "Nguyên văn chương 206"
      }
    },
    {
      "id": "hao-linh-luc-phu-bao",
      "title": "Kim Quang Chuyên tiêu hao linh lực thế nào?",
      "chapters": [
        207
      ],
      "body": "Khi Hàn Lập thực sự khởi động Kim Quang Chuyên, khoảng một phần ba pháp lực trong thân thể bị rút vào phù bảo trong thời gian ngắn. Con số thuộc lần sử dụng này, không đủ căn cứ để định ra một mức tiêu hao cố định cho mọi tu sĩ hoặc mọi lần vận dụng.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801100968458369",
        "text": "Nguyên văn chương 207"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/phu-bao-va-thanh-giao-ky/",
        "text": "Nguồn gốc Kim Quang Chuyên"
      }
    },
    {
      "id": "phap-luc-truyen-tam-thoi",
      "title": "Vì sao Hàn Lập có pháp lực tầng mười ba lúc rời hang?",
      "chapters": [
        209
      ],
      "body": "Nguyên tác cho biết một nữ tu đã dùng bí pháp truyền tạm phần pháp lực bị hạn chế cho anh. Nhờ vậy Hàn Lập từ tầng mười một có sức mạnh tầng mười ba, nhưng lượng tăng thêm sẽ tiêu tán sau vài canh giờ. Không nên tính tình trạng này như một lần đột phá vĩnh viễn.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801100968900736",
        "text": "Nguyên văn chương 209"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hồ sơ Hàn Lập"
      }
    },
    {
      "id": "thoi-han-roi-cam-dia",
      "title": "Điều gì xảy ra khi thông đạo cấm địa đóng?",
      "chapters": [
        210
      ],
      "body": "Hướng Chi Lễ ra ngoài ngay sát thời điểm thông đạo vỡ và biến mất. Theo lời kể tại chương này, trước đó không có trường hợp đệ tử bị kẹt xuất hiện trở lại trong lần mở kế tiếp; nguyên nhân mất tích chưa rõ. Cần phân biệt lời kể đó với việc khẳng định đã tận mắt xác nhận từng trường hợp.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801100968982656",
        "text": "Nguyên văn chương 210"
      },
      "related": {
        "href": "/nhan-vat/huong-chi-le/",
        "text": "Hồ sơ Hướng Chi Lễ"
      }
    },
    {
      "id": "bich-quang-dao",
      "title": "Bích Quang Đao (碧光刀) đến tay Hàn Lập từ đâu?",
      "chapters": [
        212
      ],
      "body": "Sau khi Hàn Lập hành lễ bái sư, Lý Hóa Nguyên tặng anh một thanh trường đao màu xanh làm quà gặp mặt. Hàn Lập nhận định món này thuộc loại pháp khí đỉnh cấp. Nó khác với những chiến lợi phẩm nhặt được trong các trận đánh ở cấm địa.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801105264146561",
        "text": "Nguyên văn chương 212"
      },
      "related": {
        "href": "/nhan-vat/ly-hoa-nguyen/",
        "text": "Hồ sơ Lý Hóa Nguyên"
      }
    }
  ]
},
{
  "slug": "truc-co-va-thanh-nguyen-kiem-quyet",
  "title": "Hàn Lập sau Huyết Sắc Thí Luyện: Trúc Cơ và Thanh Nguyên Kiếm Quyết",
  "description": "Đối chiếu con rối cung thủ, địa hỏa đá chịu nhiệt, thất bại luyện đan, Kiếm Ảnh Phân Quang và nhược điểm của Thanh Nguyên Kiếm Quyết.",
  "intro": "Sau khi thu được linh dược trong cấm địa, Hàn Lập phải chuẩn bị cho Trúc Cơ. Đoạn truyện này giải thích vì sao có đan dược và pháp khí trong tay vẫn chưa đủ để lập tức tiến cảnh.",
  "scope": "Tiết lộ các mốc chương 213–218 nguyên tác Vong Ngữ; chỉ đối chiếu những đoạn đọc được.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/dong-phu-va-dien-dao-ngu-hanh-tran/",
    "text": "Động phủ và Điên Đảo Ngũ Hành Trận"
  },
  "sections": [
    {
      "id": "khoi-loi-cung-thu",
      "title": "Khôi lỗi cung thủ (傀儡弓手) cần điều kiện gì?",
      "chapters": [
        213
      ],
      "body": "Con rối gỗ có cung, vật liệu giáp và mũ, thuộc pháp khí thượng phẩm. Hàn Lập chưa đem nó ra dùng vì phải biết phân thần và đưa một tia thần thức vào để điều khiển. Nguyên tác phân biệt việc quan sát bằng thần thức với bí thuật phân thần thực sự.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801105264261248",
        "text": "Nguyên văn chương 213"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hồ sơ Hàn Lập"
      }
    },
    {
      "id": "oc-thach-dia-hoa",
      "title": "Đá chịu nhiệt (坞石) trong phòng địa hỏa",
      "chapters": [
        214
      ],
      "body": "Đường hầm và phòng luyện chế được xây từ loại đá chịu nhiệt này để không bị địa hỏa nung chảy. Người dẫn đường nói nguyên liệu phải đưa từ các nước phía tây xa Việt Quốc; đại sảnh có hơn ba mươi cửa đá dẫn vào các phòng. Không nên nhầm vật liệu xây phòng với nguồn địa hỏa.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801105264375936",
        "text": "Nguyên văn chương 214"
      }
    },
    {
      "id": "phe-dan-truc-co",
      "title": "Phế đan khi luyện Trúc Cơ Đan",
      "chapters": [
        215,
        216
      ],
      "body": "Hàn Lập thất bại ở bước ngưng đan nhiều lần. Mẻ đầu tiên tạo thành những mảnh chất rắn nhạt màu; anh cất chúng lại vì vẫn chứa bột linh dược. Đọc cùng chương 216 để phân biệt thất bại luyện đan với trải nghiệm uống đan và tiến cảnh.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801105264474240",
        "text": "Nguyên văn chương 215"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/truc-co-dan-va-dia-hoa/",
        "text": "Trúc Cơ Đan và địa hỏa"
      }
    },
    {
      "id": "kiem-anh-phan-quang",
      "title": "Kiếm Ảnh Phân Quang Thuật (剑影分光术)",
      "chapters": [
        217
      ],
      "body": "Tầng cao của Thanh Nguyên Kiếm Quyết cho phép tạo kiếm ảnh từ ánh kiếm; cần có pháp bảo dạng phi kiếm hoặc phi đao trước. Theo giải thích tại đây, kiếm ảnh ban đầu chỉ đạt một phần mười uy lực bản thể, ở tầng chín đạt một phần ba. Điều kiện về pháp bảo khiến thuật này khác kỹ năng kiếm mang ở tầng thấp.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801105264720000",
        "text": "Nguyên văn chương 217"
      }
    },
    {
      "id": "nhuoc-diem-thanh-nguyen-kiem-quyet",
      "title": "Vì sao đệ tử ít tu Thanh Nguyên Kiếm Quyết quá tầng ba?",
      "chapters": [
        218
      ],
      "body": "Mã sư huynh giải thích rằng từ tầng bốn, một phần pháp lực mới luyện sẽ tự tản đi sau vài ngày: khoảng một phần mười ở tầng bốn, hai phần mười ở tầng năm và ba phần mười ở tầng sáu. Nhiều đệ tử chỉ dùng ba tầng đầu như pháp môn phụ để giữ lợi ích kiếm mang. Đây là lời giải thích tại thời điểm Hàn Lập vừa Trúc Cơ, không phải đánh giá cuối cùng về công pháp.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801105264851071",
        "text": "Nguyên văn chương 218"
      },
      "related": {
        "href": "/nhan-vat/ma-su-huynh-hoang-phong-coc/",
        "text": "Mã sư huynh"
      }
    }
  ]
},
{
  "slug": "dong-phu-va-dien-dao-ngu-hanh-tran",
  "title": "Động phủ Hàn Lập, Linh Nhãn Chi Tuyền và Điên Đảo Ngũ Hành Trận",
  "description": "Tra cứu quyền mở động phủ, Song Đồng Thử, Linh Nhãn Chi Tuyền, trận pháp Thiên Tinh Tông và Điên Đảo Ngũ Hành Trận.",
  "intro": "Khi đã Trúc Cơ, Hàn Lập có thể tìm nơi ở riêng. Từ việc thuê linh thú đến tìm mua trận kỳ, các lựa chọn cho thấy sự khác biệt giữa một động phủ bình thường và nơi tu luyện được bảo vệ.",
  "scope": "Tiết lộ các mốc chương 219–226 nguyên tác Vong Ngữ, không dựa trên hoạt hình.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/dai-dien-quyet-va-khoi-loi/",
    "text": "Đại Diễn Quyết và khôi lỗi"
  },
  "sections": [
    {
      "id": "quyen-mo-dong-phu",
      "title": "Trúc Cơ và quyền khai mở động phủ",
      "chapters": [
        219
      ],
      "body": "Hàn Lập đến gặp Chung Linh Đạo để báo đã Trúc Cơ và xin quyền khai mở động phủ. Chưởng môn nhận ra người từng dùng Thăng Tiên Lệnh và bất ngờ vì Hàn Lập có ngụy linh căn bốn thuộc tính. Cách xưng hô chuyển sang sư huynh, sư đệ cho thấy vị trí của Hàn Lập trong môn đã thay đổi.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801105264916607",
        "text": "Nguyên văn chương 219"
      },
      "related": {
        "href": "/nhan-vat/chung-linh-dao/",
        "text": "Hồ sơ Chung Linh Đạo"
      }
    },
    {
      "id": "song-dong-thu",
      "title": "Song Đồng Thử (双瞳鼠) ở Kỳ Lân Các",
      "chapters": [
        220
      ],
      "body": "Hàn Lập thuê một linh thú nhỏ để tìm địa điểm tu luyện. Nó có lông vàng, đôi mắt lớn ánh ngũ sắc; chi phí tại Kỳ Lân Các ở lần thuê này là mỗi ngày một linh thạch thấp cấp. Sau thời hạn sử dụng, người thuê chỉ cần thả để linh thú tự quay về.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801105264998527",
        "text": "Nguyên văn chương 220"
      }
    },
    {
      "id": "linh-nhan-chi-tuyen",
      "title": "Linh Nhãn Chi Tuyền có gì đặc biệt?",
      "chapters": [
        221
      ],
      "body": "Hoàng Phong Cốc có một số linh nhãn vật, phần lớn đã thuộc các tu sĩ cấp cao. Hàn Lập bất ngờ tìm được một suối linh nhãn nhỏ. Vì chưa có khả năng di chuyển nó như tu sĩ Kết Đan, anh chọn xây động phủ quanh suối và giấu hang làm nơi luyện công.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801109560031359",
        "text": "Nguyên văn chương 221"
      }
    },
    {
      "id": "thien-tinh-tong-va-tinh-tran-cac",
      "title": "Thiên Tinh Tông có bán mọi trận kỳ và trận bàn không?",
      "chapters": [
        223
      ],
      "body": "Theo lời nho sinh tại phường thị, Tinh Trần Các bán nhiều bộ khí cụ bày trận thông thường, nhưng Thiên Tinh Tông không dễ đưa bộ tốt nhất ra ngoài vì việc này có thể khiến người khác phát hiện điểm yếu của trận pháp. Đây là lời giải thích về hàng hóa tại thời điểm Hàn Lập tìm đồ bảo vệ động phủ.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801109560195199",
        "text": "Nguyên văn chương 223"
      }
    },
    {
      "id": "dien-dao-ngu-hanh-tran",
      "title": "Điên Đảo Ngũ Hành Trận (颠倒五行阵) có công dụng gì?",
      "chapters": [
        226
      ],
      "body": "Trận nổi tiếng nhờ khả năng che giấu và mê hoặc, vây đối thủ; phạm vi tương đối nhỏ và không chủ động sát thương. Tại buổi đấu giá, thanh niên đưa ra bộ khí cụ thử nghiệm mới đạt khoảng một phần mười uy lực, cam kết cải tiến trong vài năm. Đây chưa phải bộ hoàn thiện; cần phân biệt lời hứa với kết quả thực tế.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801109560572031",
        "text": "Nguyên văn chương 226"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/dong-phu-va-dien-dao-ngu-hanh-tran/#thien-tinh-tong-va-tinh-tran-cac",
        "text": "Khí cụ trận pháp của Thiên Tinh Tông"
      }
    }
  ]
},

{
  "slug": "dai-dien-quyet-va-khoi-loi",
  "title": "Đại Diễn Quyết, khôi lỗi Thiên Trúc Giáo và pháp khí của Hàn Lập",
  "description": "Tra cứu Thanh Hỏa Chướng, cách hộ phủ vận hành, Đại Diễn Quyết và giới hạn khôi lỗi ở Thiên Nam.",
  "intro": "Một cuộc chạm trán gần động phủ khiến Hàn Lập chú ý đến phương pháp điều khiển khôi lỗi. Các mốc này giải thích quan hệ giữa pháp khí, thần thức và nguồn lực tu luyện.",
  "scope": "Tiết lộ các mốc chương 228–232, 264–265 nguyên tác Vong Ngữ; không dựa trên hoạt hình.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/yen-linh-bao-va-doat-bao-dai-hoi/",
    "text": "Yến Linh Bảo và Đoạt Bảo Đại Hội"
  },
  "sections": [
    {
      "id": "vat-lieu-mac-giao",
      "title": "Nhận biết vật liệu Mặc Giao",
      "chapters": [
        228
      ],
      "body": "Hàn Lập đưa da, sừng, răng và mắt giao long cho một thợ luyện khí. Anh lấy khả năng nhận ra vật liệu làm căn cứ đánh giá tay nghề, vì không muốn giao đồ hiếm cho người không đủ năng lực. Chủ tiệm họ Từ nhận biết chúng và nói từng cùng cha luyện loại vật liệu này.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801109560785023",
        "text": "Nguyên văn chương 228"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/mac-giao-va-ket-thuc-thi-luyen/#mac-giao-tien-hoa",
        "text": "Cẩm nang về Mặc Giao"
      }
    },
    {
      "id": "thanh-hoa-chuong",
      "title": "Thanh Hỏa Chướng (青火瘴)",
      "chapters": [
        229
      ],
      "body": "Pháp khí được luyện từ hai mắt giao, tạo màn sương xanh đỏ để che vị trí người sử dụng. Theo nguyên tác, sương còn chứa một phần dịch nội đan Mặc Giao khiến người tiếp xúc có thể bị ảnh hưởng. Hàn Lập dùng màn sương để quan sát trận đấu mà không lộ vị trí. Đây là vật phẩm hư cấu.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801109560899711",
        "text": "Nguyên văn chương 229"
      }
    },
    {
      "id": "linh-thach-ho-phu",
      "title": "Linh thạch cung cấp năng lượng cho trận hộ phủ",
      "chapters": [
        231
      ],
      "body": "Hàn Lập dùng trận kỳ, trận bàn và linh thạch ở trận nhãn theo ngọc giản Tề Vân Tiêu giao. Anh dành khoảng một nửa số linh thạch đang có để tránh làm giảm hiệu quả. Lần thử đầu xác nhận trận che giấu động phủ, chưa chứng minh khả năng chống mọi cuộc tấn công.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801109561030783",
        "text": "Nguyên văn chương 231"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/dong-phu-va-dien-dao-ngu-hanh-tran/#dien-dao-ngu-hanh-tran",
        "text": "Điên Đảo Ngũ Hành Trận"
      }
    },
    {
      "id": "dai-dien-quyet",
      "title": "Đại Diễn Quyết (大衍决) và thần thức",
      "chapters": [
        232
      ],
      "body": "Lâm sư huynh giải thích đây là bí thuật khai phái của Thiên Trúc Giáo, dùng để tăng cường thần thức và luyện khả năng chia thần niệm. Đó là điều kiện để một người điều khiển nhiều khôi lỗi; chế tạo được nhiều con không đồng nghĩa điều khiển được tất cả.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801113856096383",
        "text": "Nguyên văn chương 232"
      },
      "related": {
        "href": "/nhan-vat/lam-su-huynh-thien-truc-giao/",
        "text": "Lâm sư huynh"
      }
    },
    {
      "id": "gioi-han-khoi-loi",
      "title": "Giới hạn của số lượng khôi lỗi",
      "chapters": [
        265
      ],
      "body": "Hàn Lập đọc rằng tầng một Đại Diễn Quyết cho phép phân ra hơn mười thần niệm, tầng hai trên một trăm, tầng ba có thể tới vài trăm. Anh nhận xét rằng khôi lỗi cấp thấp dù đông vẫn khó đối đầu tu sĩ Kết Đan; để chế tạo hàng trăm khôi lỗi cấp cao sẽ cần nguồn vật liệu và hồn phách rất lớn. Đây là đánh giá của Hàn Lập ở thời điểm này, không phải giới hạn toàn bộ hệ thống tu luyện.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126744651902",
        "text": "Nguyên văn chương 265"
      },
      "related": {
        "href": "/nhan-vat/hoang-long-thien-truc-giao/",
        "text": "Hoàng Long Thiên Trúc Giáo"
      }
    }
  ]
},
{
  "slug": "yen-linh-bao-va-doat-bao-dai-hoi",
  "title": "Yến Linh Bảo: đón khách, Diễn Võ Đường và Đoạt Bảo Đại Hội",
  "description": "Tra cứu linh thú hai đầu, Yến gia, Diễn Võ Đường, hộ bảo cấm chế và lệnh trưng điều của thất phái.",
  "intro": "Hàn Lập cùng Đổng Huyên Nhi tới Yến Linh Bảo giữa lúc gia tộc đón nhiều tu sĩ. Những dấu hiệu bất thường trước đại hội báo trước biến động lớn ở Việt Quốc.",
  "scope": "Tiết lộ các mốc chương 247–248, 259, 263 nguyên tác Vong Ngữ; không dựa trên hoạt hình.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/yen-gia-va-quy-linh-mon/",
    "text": "Yến gia và Quỷ Linh Môn"
  },
  "sections": [
    {
      "id": "song-thu-vu",
      "title": "Linh thú hai đầu dùng đón khách",
      "chapters": [
        247
      ],
      "body": "Yến Vũ và Yến Linh đến đón hai tu sĩ bằng đôi linh thú lớn có hai đầu, bản chữ Hán gọi là 双首鹜. Hàn Lập đã thấy loài tương tự ở Thái Nam Hội. Chức năng được thấy trong cảnh là di chuyển và chở người; không nên suy diễn đó là pháp bảo hoặc thú riêng của Hàn Lập.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801118152865918",
        "text": "Nguyên văn chương 247"
      },
      "related": {
        "href": "/nhan-vat/yen-vu/",
        "text": "Yến Vũ"
      }
    },
    {
      "id": "dien-vo-duong",
      "title": "Diễn Võ Đường của Yến gia",
      "chapters": [
        248
      ],
      "body": "Yến Linh nhắc đến các đệ tử tinh nhuệ được luyện bí pháp, trong đó có anh trai mình. Khi có người ngoài khiêu chiến, trưởng bối gọi những đệ tử này đến. Yến Vũ tiết lộ một người anh em họ đang tỷ thí có thực lực thuộc nhóm đầu Diễn Võ Đường, nhưng đoạn đối chiếu chưa nêu tên.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801118153046142",
        "text": "Nguyên văn chương 248"
      },
      "related": {
        "href": "/nhan-vat/yen-linh/",
        "text": "Yến Linh"
      }
    },
    {
      "id": "ho-bao-cam-che",
      "title": "Vì sao một số nơi không truyền âm được?",
      "chapters": [
        248
      ],
      "body": "Yến Vũ giải thích gia tộc mở một phần cấm chế hộ bảo vì khách tới đông và thành phần phức tạp. Một số khu vực vì thế không dùng được phép truyền tin từ xa, nên Yến Linh phải trực tiếp chuyển lời. Đây là trạng thái cấm chế vào dịp đại hội, không phải điều kiện mọi lúc.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801118153046142",
        "text": "Nguyên văn chương 248"
      }
    },
    {
      "id": "phan-nhom-doat-bao",
      "title": "Cách chia nhóm Đoạt Bảo Đại Hội",
      "chapters": [
        259
      ],
      "body": "Thông báo tại khách điếm chia cuộc tranh bảo thành hai nhóm: tu sĩ Việt Quốc tới ngọn núi phía tây, tu sĩ nước khác tới phía đông vào sáng hôm sau. Ai đến quá giờ được coi như bỏ cuộc. Quy định này mô tả đại hội tại Yến Linh Bảo, không phải thể thức chung của mọi đại hội.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801122449127550",
        "text": "Nguyên văn chương 259"
      }
    },
    {
      "id": "lenh-trung-dieu-that-phai",
      "title": "Lệnh trưng điều đệ tử của thất phái",
      "chapters": [
        263
      ],
      "body": "Sau khi rời Yến Linh Bảo, Hàn Lập gặp một đội tu sĩ và được đưa lệnh có chữ ký các chưởng môn cho phép trưng điều đệ tử đang du hành. Anh nhận ra dấu hiệu môn phái trên lệnh là căn cứ xác thực trong thế giới truyện. Đoạn này giải thích vì sao đệ tử khó đứng ngoài biến động dù muốn quay về bế quan.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126744455294",
        "text": "Nguyên văn chương 263"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hàn Lập"
      }
    }
  ]
},

{
  "slug": "yen-gia-va-quy-linh-mon",
  "title": "Yến gia và Quỷ Linh Môn: thỏa thuận, Huyết Linh Đại Pháp và biến động Việt Quốc",
  "description": "Giải đáp Huyết Linh Đại Pháp, nguồn liên hệ giữa Yến gia và Quỷ Linh Môn, lời thề của Vương Thiền và Yến Như Yên.",
  "intro": "Cuộc đàm phán ở Yến Linh Bảo làm thay đổi vị thế của gia tộc. Các mốc dưới đây giúp tách lời kể về công pháp và tình hình các nước khỏi những cam kết thực sự xuất hiện tại nghị sự đường.",
  "scope": "Tiết lộ ở các đoạn công khai chương 256–257 nguyên tác Vong Ngữ; không suy diễn phần khóa.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/linh-khoang-va-co-truyen-tong-tran/",
    "text": "Linh khoáng và cổ truyền tống trận"
  },
  "sections": [
    {
      "id": "huyet-linh-dai-phap",
      "title": "Huyết Linh Đại Pháp (血灵大法) xuất hiện trong lời bàn nào?",
      "chapters": [
        256
      ],
      "body": "Yến gia lão tổ dẫn ghi chép của tổ tiên về một công pháp bí truyền thuộc Vạn Linh Chân Kinh. Ông cho rằng người có tư chất thấp chỉ có thể đạt một vài tầng, còn Vương Thiền và Yến Như Yên có triển vọng cao nếu cùng tu luyện. Đó là nhận định của người trong truyện, chưa phải bằng chứng rằng công pháp thực sự đứng đầu toàn bộ giới tu tiên.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801122448898174",
        "text": "Nguyên văn chương 256"
      },
      "related": {
        "href": "/nhan-vat/yen-gia-lao-to/",
        "text": "Yến gia lão tổ"
      }
    },
    {
      "id": "lien-he-tu-to-tien",
      "title": "Vì sao Quỷ Linh Môn biết nguồn gốc Yến gia?",
      "chapters": [
        256
      ],
      "body": "Theo lời lão tổ, trước lúc qua đời tổ tiên Yến gia từng sai người liên hệ với Quỷ Linh Môn. Ông suy đoán chính liên hệ cũ khiến môn phái này để ý đến gia tộc và lựa chọn thời điểm hiện tại để thương lượng. Cần phân biệt sự liên hệ được kể lại với giả thuyết của lão tổ về kế hoạch của đối phương.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801122448898174",
        "text": "Nguyên văn chương 256"
      }
    },
    {
      "id": "sinh-tu-chu",
      "title": "Sinh tử chú và lời hẹn hôn của Vương Thiền",
      "chapters": [
        257
      ],
      "body": "Vương Thiền nói rằng việc hai người cùng lập sinh tử chú có thể xem là đã định hôn ước với Yến Như Yên. Lão tổ vẫn không gọi hắn một cách suồng sã vì chưa cử hành hôn lễ và gia tộc sắp quy thuộc Quỷ Linh Môn. Đoạn chưa giải thích mọi cơ chế của sinh tử chú.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801122448980094",
        "text": "Nguyên văn chương 257"
      },
      "related": {
        "href": "/nhan-vat/vuong-thien/",
        "text": "Vương Thiền"
      }
    }
  ]
},
{
  "slug": "linh-khoang-va-co-truyen-tong-tran",
  "title": "Linh khoáng Việt Quốc: Tứ Sát Trận, Thanh Dương ma hỏa và cổ truyền tống trận",
  "description": "Tra cứu Tứ Sát Trận, Thanh Dương ma hỏa, Thổ Độn Thuật, Hám Địa Phù, Nhật Nguyệt Đại, Đại Na Di Lệnh và cổ truyền tống trận.",
  "intro": "Trong biến động Thiên Nam, Hàn Lập bị cuốn vào việc giữ linh khoáng rồi gặp một hang sâu. Những vật phẩm và thuật pháp ở chặng này có vai trò riêng, từ hộ trận cho tới dấu tích thượng cổ.",
  "scope": "Tiết lộ các đoạn công khai chương 266–271 nguyên tác Vong Ngữ; không dựa trên hoạt hình.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/kim-co-nguyen-va-chien-su/",
    "text": "Kim Cổ Nguyên và chiến sự"
  },
  "sections": [
    {
      "id": "tu-sat-tran",
      "title": "Tứ Sát Trận (四煞阵) bảo vệ linh khoáng",
      "chapters": [
        266
      ],
      "body": "Tứ Sát Trận là trận phòng thủ mà đội thất phái dựa vào khi đối phương tới linh khoáng. Khi pháp khí bên ngoài chạm vào cấm chế, truyện mô tả ánh sáng bốn màu. Trận cho nhóm phòng thủ một điểm tựa dù nhân lực yếu hơn; không có dữ kiện cho rằng nó bất khả phá.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126744733822",
        "text": "Nguyên văn chương 266"
      },
      "related": {
        "href": "/nhan-vat/tuyen-nhac/",
        "text": "Tuyên Nhạc"
      }
    },
    {
      "id": "thanh-duong-ma-hoa",
      "title": "Thanh Dương ma hỏa (青阳魔火)",
      "chapters": [
        267
      ],
      "body": "Một nhóm người dùng cờ tập hợp lửa xanh. Các pháp khí và phép chống trả trong cảnh không ngăn được ma hỏa, vì vậy Lữ Thiên Mông thúc giục đồng đội về trận. Mốc này cho thấy uy lực của thuật trong một trận cụ thể chứ không định hạng tuyệt đối so với các loại linh hỏa khác.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126744832126",
        "text": "Nguyên văn chương 267"
      },
      "related": {
        "href": "/nhan-vat/lu-thien-mong/",
        "text": "Lữ Thiên Mông"
      }
    },
    {
      "id": "tho-don-thuat",
      "title": "Thổ Độn Thuật và lý do Hàn Lập tiếc vì chưa học",
      "chapters": [
        268
      ],
      "body": "Khi bị vùi dưới đất, Hàn Lập nghĩ nếu đã biết phép độn thổ thì việc di chuyển sẽ dễ dàng hơn. Anh đang thiếu khả năng này, nên phải dựa vào các khôi lỗi dạng thằn lằn để tìm đường. Đừng nhầm năng lực của khôi lỗi với việc chính Hàn Lập đã tu thành Thổ Độn Thuật.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745012350",
        "text": "Nguyên văn chương 268"
      }
    },
    {
      "id": "ham-dia-phu",
      "title": "Hám Địa Phù (撼地符) là vật gì?",
      "chapters": [
        268
      ],
      "body": "Lời đối thoại giữa hai tu sĩ phía Ma đạo cho biết Liên Phi Hoa đã dùng một Hám Địa Phù, được người đi cùng gọi là phù lục trung cấp rất hiếm. Cảnh nối việc sử dụng phù này với biến cố đất đá dưới linh khoáng; đây là vật phẩm hư cấu, không phải hiện tượng địa chất có thực.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745012350",
        "text": "Nguyên văn chương 268"
      }
    },
    {
      "id": "nhat-nguyet-dai",
      "title": "Nhật Nguyệt Đại (日月袋) của Lữ Thiên Mông",
      "chapters": [
        269
      ],
      "body": "Nhật Nguyệt Đại là chiếc túi mà Lữ Thiên Mông đã dùng để thu yêu thú. Trong hang, nó tạm thời hút nhện vào bên trong nhưng sau đó không nghe sự điều khiển thu về của chủ nhân như dự tính. Vì vậy, thu được vật bằng túi chưa đồng nghĩa đã khống chế hoàn toàn yêu thú.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745094270",
        "text": "Nguyên văn chương 269"
      },
      "related": {
        "href": "/nhan-vat/lu-thien-mong/",
        "text": "Hồ sơ Lữ Thiên Mông"
      }
    },
    {
      "id": "dai-na-di-lenh",
      "title": "Đại Na Di Lệnh (大挪移令) được nhận ra thế nào?",
      "chapters": [
        271
      ],
      "body": "Hàn Lập tìm thấy lệnh bài xanh phát ánh sáng nhạt cạnh bộ hài cốt có năm màu. Anh chưa biết công dụng thật sự; thử truyền linh lực vào lệnh khiến linh lực bị hút nhanh nên lập tức dừng. Đây là mốc phát hiện và thử vật, không phải lúc đã dùng lệnh thành công.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745258110",
        "text": "Nguyên văn chương 271"
      }
    },
    {
      "id": "co-truyen-tong-tran",
      "title": "Vì sao cổ truyền tống trận chưa thể sử dụng?",
      "chapters": [
        271
      ],
      "body": "Một góc trận được phát hiện trong hang đã hư hỏng. Hàn Lập không thử kích hoạt nó mà ghi lại hoa văn và bố cục vào ngọc giản để tìm người xem có thể sửa hay không. Đoạn chưa xác định đích đến; đừng nhầm phát hiện trận pháp với chuyến truyền tống về sau.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745258110",
        "text": "Nguyên văn chương 271"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hàn Lập"
      }
    }
  ]
},

{
  "slug": "kim-co-nguyen-va-chien-su",
  "title": "Kim Cổ Nguyên: chiến sự Ma đạo và linh thú của Hàn Lập",
  "description": "Tra cứu Kim Cổ Nguyên, khống thần pháp trận, việc tích nguyên liệu và sức mạnh Trúc Cơ của Hàn Lập trong chiến sự.",
  "intro": "Sau biến cố linh khoáng, Hàn Lập vừa tìm cơ hội nuôi linh thú, vừa phải thực hiện nhiệm vụ ở tiền tuyến. Các mục dưới đây phân biệt những cơ chế tu luyện và hoàn cảnh được xác nhận ở thời điểm này.",
  "scope": "Tiết lộ nội dung phần công khai chương 272–274 nguyên tác Vong Ngữ, không dùng dị bản hoạt hình.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/te-van-tieu-va-sua-truyen-tong-tran/",
    "text": "Tề Vân Tiêu và việc sửa cổ truyền tống trận"
  },
  "sections": [
    {
      "id": "kim-co-nguyen",
      "title": "Kim Cổ Nguyên (金鼓原) nằm ở đâu?",
      "chapters": [
        272
      ],
      "body": "Địa danh này nằm ở vùng giáp Việt Quốc và Xa Kỵ Quốc, được xác định là chiến trường chính giữa thất phái và lục tông. Hàn Lập bị lưu lại đây sau nhiệm vụ hộ tống linh thạch. Không nên đồng nhất địa danh ấy với khu linh khoáng đã gặp biến cố trước đó.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745323646",
        "text": "Nguyên văn chương 272"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hàn Lập"
      }
    },
    {
      "id": "khong-than-phap-tran",
      "title": "Khống thần pháp trận (控神法阵) dùng cho trứng yêu thú",
      "chapters": [
        272
      ],
      "body": "Trước khi ra chiến trường, Hàn Lập áp dụng một trận pháp để thiết lập liên hệ với hai trứng nhện. Đoạn này cho thấy linh tuyền có tác dụng hỗ trợ quá trình ấp, còn trận pháp hướng đến việc khống chế linh thú. Đây là hai chức năng khác nhau; trứng chưa nở trong cảnh này.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745323646",
        "text": "Nguyên văn chương 272"
      }
    },
    {
      "id": "linh-thach-va-dan-phuong",
      "title": "Nguồn linh thạch để gom nguyên liệu cổ phương",
      "chapters": [
        273
      ],
      "body": "Nguyên liệu đan phương khiến Hàn Lập phải sử dụng phần lớn linh thạch đang có. Anh bổ sung tài lực bằng dược thảo, phần thưởng nhiệm vụ và chiến lợi phẩm đổi tại sở giao dịch. Các sở giao dịch trong trại của những môn phái khác cũng là đầu mối anh nhờ dò tìm đan phương.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745913470",
        "text": "Nguyên văn chương 273"
      }
    },
    {
      "id": "truc-co-trung-ky",
      "title": "Hàn Lập ở tiểu cảnh giới nào sau một năm?",
      "chapters": [
        273
      ],
      "body": "Nguyên tác xác nhận anh ở Trúc Cơ trung kỳ và đã có chút danh tiếng trong nhóm tu sĩ cùng cảnh giới. Phù bảo và Đại Diễn Quyết giúp anh có cơ hội rút lui trước đối thủ Trúc Cơ hậu kỳ; điều này không đồng nghĩa anh đã đột phá Kết Đan hay thắng được mọi đối thủ.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801126745913470",
        "text": "Nguyên văn chương 273"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hồ sơ Hàn Lập"
      }
    }
  ]
},
{
  "slug": "te-van-tieu-va-sua-truyen-tong-tran",
  "title": "Tề Vân Tiêu, Tân Như Âm và việc sửa cổ truyền tống trận",
  "description": "Tra cứu cuộc hẹn ở quán trà, ngọc bội xanh, linh thảo của Tân Như Âm và bản vẽ trận pháp.",
  "intro": "Tìm được trận pháp cổ chưa giúp Hàn Lập rời Thiên Nam ngay. Tề Vân Tiêu và người bạn tinh thông trận pháp là đầu mối để anh giải quyết phần hư hỏng.",
  "scope": "Tiết lộ các đoạn công khai chương 275–278 nguyên tác Vong Ngữ; chưa xác nhận trận đã sửa xong ở thời điểm này.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/viet-kinh-va-hinh-vuong-phu/",
    "text": "Việt Kinh và Hinh Vương phủ"
  },
  "sections": [
    {
      "id": "tra-quan-va-linh-khi",
      "title": "Quán trà có linh khí ở chương 275",
      "chapters": [
        275
      ],
      "body": "Hàn Lập nhận thấy hương trà tỏa linh khí nhẹ. Quán nhỏ nhưng đông khách, có quy định giới hạn lượng trà mỗi người được dùng một ngày. Chưởng quầy cũng là tu sĩ Luyện Khí khoảng tầng bốn; quán vì vậy không chỉ là bối cảnh sinh hoạt của người phàm.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801131041110142",
        "text": "Nguyên văn chương 275"
      }
    },
    {
      "id": "ngoc-boi-tin-vat",
      "title": "Ngọc bội xanh để tìm Tề Vân Tiêu",
      "chapters": [
        275
      ],
      "body": "Tín vật của khách họ Hàn giúp chưởng quầy nhận ra người mà Tề Vân Tiêu đã dặn đón tiếp. Ông dẫn đường tới gặp Tề. Ngọc bội trong cảnh này đóng vai trò nhận diện, không được mô tả là pháp bảo tấn công hay chìa khóa vận hành truyền tống trận.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801131041110142",
        "text": "Nguyên văn chương 275"
      },
      "related": {
        "href": "/nhan-vat/te-van-tieu/",
        "text": "Tề Vân Tiêu"
      }
    },
    {
      "id": "linh-thao-tan-nhu-am",
      "title": "Vì sao Tề Vân Tiêu vẫn cần linh thảo?",
      "chapters": [
        276
      ],
      "body": "Theo lời Tề Vân Tiêu, dược thảo nghìn năm Hàn Lập cung cấp trước đó đã giúp người bạn giữ được tính mạng, nhưng bệnh vẫn chưa khỏi. Tề muốn tìm thêm dược liệu nhiều năm tuổi và đề nghị đổi bằng trận khí. Hàn Lập đang cần sự hỗ trợ sửa trận nên không chỉ quan tâm đến giá trị các trận khí.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801131041159294",
        "text": "Nguyên văn chương 276"
      },
      "related": {
        "href": "/nhan-vat/tan-nhu-am/",
        "text": "Tân Như Âm"
      }
    },
    {
      "id": "ban-ve-co-truyen-tong-tran",
      "title": "Tân Như Âm nhận ra cổ truyền tống trận từ đâu?",
      "chapters": [
        278
      ],
      "body": "Hàn Lập không thể di chuyển nguyên vật nên đem bản sao hình dạng trận trong ngọc giản. Tân Như Âm xem và nhận ra đó là trận truyền tống cổ. Việc nhận dạng là bước đầu để đánh giá khả năng phục hồi, chưa chứng minh trận đã hoạt động trở lại.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801131041437821",
        "text": "Nguyên văn chương 278"
      },
      "related": {
        "href": "/nhan-vat/tan-nhu-am/",
        "text": "Hồ sơ Tân Như Âm"
      }
    }
  ]
},
{
  "slug": "viet-kinh-va-hinh-vuong-phu",
  "title": "Việt Kinh và Hinh Vương phủ: người phàm gặp tiên duyên",
  "description": "Giải đáp Bình Nhi, thế lực Việt Quốc, Dẫn Khí Thuật, Hộ Tâm Hoàn và việc tuyển người có linh căn.",
  "intro": "Việt Kinh là nơi Hàn Lập tiếp xúc với các gia tộc người phàm, nhưng những cuộc gặp gỡ ở đây cũng hé lộ ảnh hưởng của giới tu tiên.",
  "scope": "Tiết lộ những đoạn xem công khai chương 282–289 nguyên tác Vong Ngữ; chỉ đối chiếu các thông tin đã xuất hiện.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/kiem-soat-than-thuc-va-hac-sat-tu-la-cong/",
    "text": "Khống Thần Thuật, liễm khí và Hắc Sát Tu La Công"
  },
  "sections": [
    {
      "id": "binh-nhi-mac-phuong-vu",
      "title": "Bình Nhi ở Tần phủ là ai?",
      "chapters": [
        282,
        283
      ],
      "body": "Người được gọi là Bình Nhi tại Tần phủ được Hàn Lập nhận ra là Mặc Phượng Vũ. Đây là cách xưng hô trong nhà họ Tần, không phải căn cứ để lập thêm một nhân vật riêng. Câu chuyện nối lại duyên cũ giữa Hàn Lập và những người còn sống của Mặc gia.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801131041732732",
        "text": "Nguyên văn chương 282"
      },
      "related": {
        "href": "/nhan-vat/mac-phuong-vu/",
        "text": "Mặc Phượng Vũ"
      }
    },
    {
      "id": "the-luc-viet-quoc",
      "title": "Vì sao môn phái tu tiên có ảnh hưởng đến thế lực giang hồ?",
      "chapters": [
        283
      ],
      "body": "Hàn Lập đánh giá việc báo thù của Mặc Phượng Vũ trong bối cảnh các môn phái và gia tộc tu tiên nắm ảnh hưởng lớn ở Việt Quốc. Lam Châu thuộc phạm vi ảnh hưởng của Linh Thú Sơn. Việc Ngũ Sắc Môn có chỗ dựa tu tiên là suy xét của Hàn Lập, chưa phải lời xác nhận trực tiếp về quan hệ đó.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801131041847421",
        "text": "Nguyên văn chương 283"
      }
    },
    {
      "id": "dan-khi-thuat",
      "title": "Dẫn Khí Thuật (引气术) che giấu tu vi như thế nào?",
      "chapters": [
        284
      ],
      "body": "Tu sĩ Trúc Cơ có thể học thuật thu lại linh khí quanh thân. Hàn Lập dùng nó khi gặp những tu sĩ Luyện Khí trong tửu lâu, khiến người có tu vi thấp hơn khó phân biệt anh với phàm nhân. Không nên đồng nhất thuật này với bí quyết liễm khí vô danh mà anh học sau đó.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801131041912956",
        "text": "Nguyên văn chương 284"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hàn Lập"
      }
    },
    {
      "id": "ho-tam-hoan",
      "title": "Hộ Tâm Hoàn (护心丸) xuất hiện ở đâu?",
      "chapters": [
        287
      ],
      "body": "Một vị trưởng giả họ Hoa tặng Hàn Lập Hộ Tâm Hoàn vì nể tình Tần Ngôn. Tần Ngôn đánh giá đây là thuốc bí chế quý; trong mắt tu sĩ Trúc Cơ như Hàn Lập, nó vẫn là thuốc của người phàm. Chương này chưa công bố thành phần hay công hiệu chi tiết.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801135337207932",
        "text": "Nguyên văn chương 287"
      }
    },
    {
      "id": "kiem-tra-linh-can",
      "title": "Tiên duyên ở Hinh Vương phủ có nghĩa gì?",
      "chapters": [
        289
      ],
      "body": "Buổi gặp mặt không bảo đảm mọi người đều có thể học tiên thuật. Ngô tiên sư kiểm tra tư chất, sau đó xác nhận Đồng Cảnh có linh căn và có cơ hội học cùng tiểu Vương gia. Đây là ví dụ về điều kiện tư chất, chưa phải một lần đột phá cảnh giới.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801135337355388",
        "text": "Nguyên văn chương 289"
      },
      "related": {
        "href": "/nhan-vat/dong-canh/",
        "text": "Đồng Cảnh"
      }
    }
  ]
},
{
  "slug": "kiem-soat-than-thuc-va-hac-sat-tu-la-cong",
  "title": "Khống Thần Thuật, bí quyết liễm khí và Hắc Sát Tu La Công",
  "description": "Tra cứu ba phương diện thần thức, che giấu linh khí, bí quyết nhà họ Tiêu và lời giới thiệu đến Bách Dược Viên.",
  "intro": "Những sự việc tại Việt Kinh đặt Hàn Lập trước các thuật pháp có giới hạn khác nhau. Nguyên tác cho thấy tu vi cao không khiến mọi pháp thuật đều hữu ích.",
  "scope": "Tiết lộ các đoạn xem công khai chương 293, 296–299 nguyên tác Vong Ngữ; chưa kết luận số phận các nhân vật ở chương sau.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/mong-son-ngu-huu-va-huyet-chu/",
    "text": "Mông Sơn Ngũ Hữu và Huyết Chú"
  },
  "sections": [
    {
      "id": "khong-than-thuat",
      "title": "Khống Thần Thuật (控神术) khác Khống Thần pháp trận ở điểm nào?",
      "chapters": [
        293
      ],
      "body": "Trong thế giới hư cấu, Khống Thần Thuật chỉ có hiệu quả với phàm nhân và yêu cầu người sử dụng đã Trúc Cơ, có thần thức mạnh. Vì tiêu hao tâm thần và không tác dụng với tu sĩ, nó ít được học. Không phải trận pháp khống chế trứng yêu thú ở chương 272.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801135337683068",
        "text": "Nguyên văn chương 293"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/kim-co-nguyen-va-chien-su/#khong-than-phap-tran",
        "text": "Khống thần pháp trận ở chương 272"
      }
    },
    {
      "id": "bi-quyet-liem-khi",
      "title": "Cuốn sách cổ nhà họ Tiêu và bí quyết liễm khí vô danh",
      "chapters": [
        296,
        297
      ],
      "body": "Lão nhân nhà họ Tiêu đưa ra một cuốn sách cũ màu vàng, chất liệu bền, văn tự cổ mà Hàn Lập không nhận ra. Bí quyết liễm khí được truyền lại từ đó; chương 297 ghi nhận Hàn Lập bước đầu lĩnh hội sau một đêm. Chưa có tên công pháp được xác nhận.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801139632912508",
        "text": "Nguyên văn chương 296"
      }
    },
    {
      "id": "thu-gioi-thieu-bach-duoc-vien",
      "title": "Vì sao Hàn Lập gửi người tới Bách Dược Viên thay vì nhận đồ đệ?",
      "chapters": [
        297
      ],
      "body": "Hàn Lập không nhận cô gái nhà họ Tiêu làm đồ đệ. Anh trao tín vật và truyền âm phù để nàng tìm Mã tiền bối tại Bách Dược Viên, cùng hai pháp khí thượng phẩm. Đây là một lời giới thiệu, chưa thể coi là việc bái sư thành công.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801139633027196",
        "text": "Nguyên văn chương 297"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hàn Lập"
      }
    },
    {
      "id": "hac-sat-tu-la-cong",
      "title": "Hắc Sát Tu La Công (黑煞修罗功) có rủi ro gì?",
      "chapters": [
        299
      ],
      "body": "Ở đoạn xuất hiện người trẻ che mặt, nhân vật này nói mình gặp phản phệ khi tu luyện. Người lớn tuổi suy đoán nguyên nhân có thể là nóng vội. Đây là thông tin qua lời nhân vật, chưa đủ để kết luận toàn bộ cơ chế công pháp hoặc căn tính người luyện.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801139633191036",
        "text": "Nguyên văn chương 299"
      }
    }
  ]
},
{
  "slug": "mong-son-ngu-huu-va-huyet-chu",
  "title": "Mông Sơn Ngũ Hữu, Huyết Chú và lời hứa Trúc Cơ",
  "description": "Tra cứu nhóm Mông Sơn, Huyết Chú, Thanh Âm Viện, Thiên Lôi Tử và lý do Hắc Sát Giáo thu hút người tu luyện.",
  "intro": "Mông Sơn Ngũ Hữu là một nhóm kết nghĩa, không phải tên một môn phái. Những lựa chọn tại Việt Kinh cho thấy lời hứa tiến vào Trúc Cơ có thể tác động mạnh đến quan hệ giữa các tán tu.",
  "scope": "Có tiết lộ phần công khai chương 300–305 nguyên tác Vong Ngữ; các danh xưng trong nhóm chưa phải tên đầy đủ.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/hac-phong-tran-va-phu-bao-ngoc-xich/",
    "text": "Hắc Phong Trận và phù bảo ngọc xích"
  },
  "sections": [
    {
      "id": "mong-son-ngu-huu",
      "title": "Mông Sơn Ngũ Hữu là nhóm nào?",
      "chapters": [
        300
      ],
      "body": "Năm người từng kết nghĩa tại Mông Sơn. Người thứ hai và người thứ ba còn là đạo lữ; sự an nguy của người thứ ba dẫn tới bất đồng trong nhóm. Chương 300 xác nhận mối quan hệ này qua đối thoại, nhưng chưa nêu đầy đủ họ tên từng người.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801139633256572",
        "text": "Nguyên văn, vị trí chương 300"
      }
    },
    {
      "id": "huyet-chu",
      "title": "Huyết Chú và điều kiện Hàn Lập đặt ra",
      "chapters": [
        301
      ],
      "body": "Huyết Chú là ràng buộc mà các tu sĩ Mông Sơn đang muốn thoát khỏi. Hàn Lập cho biết việc nghiên cứu nó không đồng nghĩa với cam kết giải chú; nếu giúp thành công, anh yêu cầu nhóm cung cấp thông tin và tạm thời phối hợp chống thế lực truy đuổi. Đây là điều kiện trao đổi, không phải quan hệ sư đồ.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801139633371260",
        "text": "Nguyên văn, vị trí chương 301"
      },
      "related": {
        "href": "/nhan-vat/han-lap/",
        "text": "Hồ sơ Hàn Lập"
      }
    },
    {
      "id": "thanh-am-vien",
      "title": "Thanh Âm Viện (清音院) nằm ở đâu?",
      "chapters": [
        302
      ],
      "body": "Thanh Âm Viện là một khu nhà trong Tần phủ, gần chỗ Hàn Lập ở. Tần Ngôn sắp xếp nơi này cho các vị khách Hàn Lập đưa về; chương 303 tiếp tục dùng tên ấy khi nhóm Mông Sơn tập trung. Không nhầm đây với một môn phái hay động phủ riêng.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801139633551484",
        "text": "Nguyên văn, vị trí chương 302"
      },
      "related": {
        "href": "/nhan-vat/tan-ngon/",
        "text": "Hồ sơ Tần Ngôn"
      }
    },
    {
      "id": "thien-loi-tu",
      "title": "Thiên Lôi Tử (天雷子) trong vụ Mông Sơn",
      "chapters": [
        304
      ],
      "body": "Người thứ năm đem một viên châu xanh ra để đe dọa những người còn lại và đòi rời đi. Tên Thiên Lôi Tử đã xuất hiện trong cuộc giao đấu với Phong Nhạc trước đó; ở đây nó là vật được các thành viên nhận ra, không phải tên một thuật pháp của Hắc Sát Giáo.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801139633649788",
        "text": "Nguyên văn, vị trí chương 304"
      },
      "related": {
        "href": "/nhan-vat/phong-nhac/",
        "text": "Thiên Lôi Tử trong trận với Phong Nhạc"
      }
    },
    {
      "id": "loi-hua-truc-co",
      "title": "Vì sao Hắc Sát Giáo thu hút tu sĩ Luyện Khí?",
      "chapters": [
        305
      ],
      "body": "Lời độc thoại của người thứ năm giải thích sức hấp dẫn của lời hứa Trúc Cơ: nàng tin giáo chủ có thể giúp người Luyện Khí vượt qua giới hạn tư chất, nếu lập đủ công. Đây là động cơ và nhận thức của nhân vật, không phải sự bảo đảm rằng mọi đệ tử đều có thể Trúc Cơ.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143928699004",
        "text": "Nguyên văn, vị trí chương 305"
      }
    }
  ]
},
{
  "slug": "hac-phong-tran-va-phu-bao-ngoc-xich",
  "title": "Hắc Phong Trận, Hỏa Diễm Liên Hoàn Phi Xoa và phù bảo ngọc xích",
  "description": "Tra cứu trận pháp Hắc Sát Giáo, pháp khí Hàn Lập sử dụng tại Việt Kinh, giới hạn hóa yêu và nhận định về giáo chủ.",
  "intro": "Các đoạn giao đấu tại Việt Kinh cho thấy sự khác nhau giữa pháp khí, phù bảo, trận pháp và năng lực thần thức của tu sĩ. Hắc Sát Giáo cũng chưa bộc lộ hết thực lực ở thời điểm này.",
  "scope": "Tiết lộ phần công khai chương 307–312; số chương dùng vị trí mục lục WebNovel, vì nhan đề chữ Hán tại vị trí 310–311 lệch số. Không suy diễn từ hoạt hình.",
  "next": {
  "href": "/bo-truyen/pham-nhan-tu-tien/tu-quang-cau-va-cu-kiem-thuat/",
  "text": "Tử Quang Cầu, Cự Kiếm Thuật và chân bảo ở Việt Kinh"
},
  "sections": [
    {
      "id": "hac-phong-tran",
      "title": "Hắc Phong Trận (黑风阵) nhằm đối phó ai?",
      "chapters": [
        307
      ],
      "body": "Vị Huyết Thị đầu trọc nhận thấy Hàn Lập là tu sĩ Trúc Cơ trung kỳ, cao hơn mình một bậc. Hắn đề nghị dùng Hắc Phong Trận để tăng khả năng bắt đối phương. Chương này xác nhận tên và mục đích của trận, chưa đủ căn cứ để mô tả toàn bộ cấu tạo trận pháp.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143928846460",
        "text": "Nguyên văn, vị trí chương 307"
      }
    },
    {
      "id": "hoa-diem-lien-hoan-phi-xoa",
      "title": "Hỏa Diễm Liên Hoàn Phi Xoa (火焰连环飞叉)",
      "chapters": [
        308
      ],
      "body": "Đây là một bộ ba pháp khí dạng xiên đỏ. Hàn Lập giữ lại chiến lợi phẩm từ cuộc gặp nhện máu vì bộ pháp khí này thuận tiện điều khiển chung. Trong lần xuất hiện tại Việt Kinh, ba chiếc phối hợp công kích một pháp khí cờ đen.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143928944764",
        "text": "Nguyên văn, vị trí chương 308"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/linh-khoang-va-co-truyen-tong-tran/",
        "text": "Linh khoáng và cổ truyền tống trận"
      }
    },
    {
      "id": "dai-dien-dieu-khien-phap-khi",
      "title": "Đại Diễn Quyết giúp điều khiển nhiều pháp khí ra sao?",
      "chapters": [
        308
      ],
      "body": "Khác với công dụng điều khiển khôi lỗi đã được giới thiệu trước đó, đoạn này trực tiếp minh họa lợi ích của thần thức khi ngự đồng thời nhiều pháp khí. Hàn Lập có thể điều phối các bộ pháp khí khác nhau mà không rối loạn. Không nên biến số lượng trong một cảnh thành giới hạn tối đa của công pháp.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143928944764",
        "text": "Nguyên văn, vị trí chương 308"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/dai-dien-quyet-va-khoi-loi/",
        "text": "Đại Diễn Quyết và khôi lỗi"
      }
    },
    {
      "id": "phu-bao-ngoc-xich",
      "title": "Phù bảo ngọc xích và tốc độ kích hoạt",
      "chapters": [
        310
      ],
      "body": "Lá phù màu xanh hóa thành một thước ngọc nhỏ rồi phân hóa thành nhiều hình thước tương tự. Nguyên văn so sánh việc kích hoạt phù bảo ở Trúc Cơ trung kỳ nhanh hơn thời Luyện Khí. Chưa xác nhận tên riêng của phù bảo này; ngọc xích là cách gọi theo hình dạng.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143929124988",
        "text": "Nguyên văn, vị trí chương 310"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/phu-bao-va-thanh-giao-ky/",
        "text": "Phân biệt phù bảo và pháp khí"
      }
    },
    {
      "id": "bach-lan-thuan",
      "title": "Bạch Lân Thuẫn (白磷盾) có chống nổi yêu hóa không?",
      "chapters": [
        310
      ],
      "body": "Nhóm Mông Sơn dùng thuẫn để phòng thủ trước vị Huyết Thị đã yêu hóa. Tại thời điểm pháp lực của nhóm cạn dần, thuẫn bị đánh bật. Điều này cho thấy hiệu quả của vật phòng ngự còn phụ thuộc người vận dụng; không đủ để xếp hạng tuyệt đối so với tất cả pháp bảo khác.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143929124988",
        "text": "Nguyên văn, vị trí chương 310"
      }
    },
    {
      "id": "hoa-yeu-thuat",
      "title": "Hóa Yêu Thuật (化妖术) có tiêu hao nguyên khí?",
      "chapters": [
        312
      ],
      "body": "Người tự xưng Thiết La báo cáo với giáo chủ rằng mình đã sử dụng Hóa Yêu Thuật và bị hao tổn nguyên khí. Đây là lời xác nhận trực tiếp về cái giá phải chịu của người thi triển. Chưa thể suy ra thời gian duy trì hoặc kết luận mọi người của Hắc Sát Giáo đều có khả năng ấy.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143929321596",
        "text": "Nguyên văn, vị trí chương 312"
      }
    },
    {
      "id": "tu-vi-giao-chu",
      "title": "Hắc Sát giáo chủ đã Kết Đan chưa?",
      "chapters": [
        311
      ],
      "body": "Trong cuộc bàn bạc, người đứng đầu nhóm Mông Sơn nói còn chưa biết tu vi thật của giáo chủ. Hàn Lập nhận định đối thủ nhiều nhất là Trúc Cơ hậu kỳ, không phải Kết Đan. Cần phân biệt nhận định của Hàn Lập ở thời điểm này với xác nhận khách quan về cảnh giới ở các chương sau.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143929206908",
        "text": "Nguyên văn, vị trí chương 311"
      }
    }
  ]
},
{
  "slug": "tu-quang-cau-va-cu-kiem-thuat",
  "title": "Tử Quang Cầu, Cự Kiếm Thuật và chân bảo ở Việt Kinh",
  "description": "Phân biệt pháp khí quan sát trận pháp, giới hạn ngự khí ở Trúc Cơ trung kỳ, phù bảo, chân bảo và Hóa Yêu tại Việt Kinh.",
  "intro": "Tại hoàng cung, những công cụ tu tiên tưởng như quen thuộc lại bộc lộ giới hạn rất khác nhau. Các đoạn nguyên tác giúp phân biệt quan sát linh khí, điều khiển pháp khí và công dụng của chân bảo.",
  "scope": "Có tiết lộ phần công khai chương 315–324. Không lấy tình tiết từ hoạt hình.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/viet-hoang-va-huyet-ngung-ngu-hanh-dan/",
    "text": "Việt Hoàng và Huyết Ngưng Ngũ Hành Đan"
  },
  "sections": [
    {
      "id": "tran-phap-du-phong",
      "title": "Điên Đảo Ngũ Hành Trận được dùng làm đường lui như thế nào?",
      "chapters": [
        315
      ],
      "body": "Trước khi cùng đồng môn vào hoàng cung, Hàn Lập bí mật chuẩn bị trận kỳ và trận bàn của bộ Điên Đảo Ngũ Hành Trận cải tiến do Tề Vân Tiêu tặng. Trận là phương án bảo hiểm riêng của anh trong trường hợp đánh giá sai thực lực Hắc Sát Giáo. Đó là lần sử dụng bộ trận khí đã có, không phải một trận pháp mới được sáng tạo ở Việt Kinh.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801143929534588",
        "text": "Nguyên văn, chương 315"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/te-van-tieu-va-sua-truyen-tong-tran/",
        "text": "Tề Vân Tiêu và nguồn gốc trận khí"
      }
    },
    {
      "id": "tu-quang-cau",
      "title": "Tử Quang Cầu (紫光球) quan sát được gì?",
      "chapters": [
        318
      ],
      "body": "Hàn Lập đưa quả cầu cho Lưu Tĩnh để vị sư huynh tự quan sát một phương vị có dao động linh khí khác thường. Lưu Tĩnh nhận ra linh khí ở đó thưa hơn vùng lân cận. Cảnh này cho thấy công dụng hỗ trợ khảo sát trận pháp; không có căn cứ để xem quả cầu như một thần vật nhìn thấu tất cả cấm chế.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801148207986822",
        "text": "Nguyên văn, chương 318"
      }
    },
    {
      "id": "gioi-han-ngu-khi",
      "title": "Hàn Lập điều khiển được bao nhiêu pháp khí ở Trúc Cơ trung kỳ?",
      "chapters": [
        319
      ],
      "body": "Nguyên tác phân biệt lượng món hình thể và số pháp khí thực tế phải vận dụng: nhiều bộ đồng nhất được điều khiển chung nên tiêu hao tương ứng khoảng ba pháp khí. Với các pháp khí đỉnh giai riêng biệt, pháp lực lúc ấy chỉ đủ cho khoảng năm món, dù thần thức mạnh. Đây là giới hạn tại cảnh này, không cố định cho các cảnh giới sau.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801148208068742",
        "text": "Nguyên văn, chương 319"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/dai-dien-quyet-va-khoi-loi/",
        "text": "Đại Diễn Quyết và phân thần"
      }
    },
    {
      "id": "cu-kiem-thuat",
      "title": "Cự Kiếm Thuật (巨剑术) trong lần đối đầu Thanh Văn",
      "chapters": [
        319
      ],
      "body": "Các pháp khí đang được Hàn Lập ngự hợp về một chỗ và sinh ra một quang kiếm lớn có ba sắc vàng, đen, đỏ. Đây là hiệu ứng hợp lực của những pháp khí trong cảnh, không phải tên riêng của một thanh kiếm vật chất mà Hàn Lập sở hữu.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801148208068742",
        "text": "Nguyên văn, chương 319"
      }
    },
    {
      "id": "chan-bao-va-phu-bao",
      "title": "Chân bảo khác phù bảo ở thời gian kích hoạt ra sao?",
      "chapters": [
        323
      ],
      "body": "Lời kể xác nhận chân bảo khó kích hoạt hơn phù bảo thông thường. Lưu Tĩnh cần đồng môn bảo vệ và dùng pháp khí phòng hộ trước khi ngồi truyền pháp lực vào lá phù có hình hỏa điểu. Điều này giải thích tại sao sức mạnh của một vật không đồng nghĩa với khả năng dùng ngay trong mọi tình huống.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801148208445574",
        "text": "Nguyên văn, chương 323"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/phu-bao-va-thanh-giao-ky/",
        "text": "Phân biệt phù bảo và pháp khí"
      }
    },
    {
      "id": "hoa-dieu-chan-bao",
      "title": "Hỏa điểu chân bảo biểu hiện sức mạnh pháp bảo Kết Đan thế nào?",
      "chapters": [
        324
      ],
      "body": "Ngọn lửa của pháp bảo dưới hình thái chim lửa vượt xa hỏa diễm bình thường trong cảnh, tiêu diệt các huyết thị còn đang biến đổi. Phản ứng kinh ngạc của Hàn Lập nối kết biểu hiện ấy với uy lực pháp bảo của tu sĩ Kết Đan, nhưng không có thước đo để suy ra cấp độ cụ thể của mọi chân bảo.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801148208511110",
        "text": "Nguyên văn, chương 324"
      }
    }
  ]
},
{
  "slug": "viet-hoang-va-huyet-ngung-ngu-hanh-dan",
  "title": "Việt Hoàng, Huyết Luyện Thần Quang và Huyết Ngưng Ngũ Hành Đan",
  "description": "Tra cứu cảnh giới Việt Hoàng, đặc tính huyết quang, Ô Long Đoạt, khả năng trận khí và nguồn gốc các đan của Hắc Sát Giáo.",
  "intro": "Những gì Hàn Lập phát hiện ở cuối cuộc đối đầu tại Việt Kinh làm sáng tỏ nhiều bí ẩn của Hắc Sát Giáo. Cần phân biệt quan sát ban đầu với lời giải trong ngọc giản thu được sau đó.",
  "scope": "Tiết lộ phần công khai chương 325–330; chỉ mô tả tính chất được nguyên tác xác nhận ở chặng này.",
  "next": {
    "href": "/bo-truyen/pham-nhan-tu-tien/#cam-nang",
    "text": "Về cẩm nang",
    "label": "return"
  },
  "sections": [
    {
      "id": "tu-vi-viet-hoang",
      "title": "Việt Hoàng có tu vi gì khi lộ thân phận?",
      "chapters": [
        325
      ],
      "body": "Ban đầu các tu sĩ Hoàng Phong Cốc không nhận ra pháp lực của Việt Hoàng. Khi ông ta ra tay, Hàn Lập nhận biết dao động pháp lực ở mức Trúc Cơ hậu kỳ. Cách che giấu tu vi chưa được xác định tại đoạn này; không nên đồng nhất nó với khẩu quyết liễm khí của Hàn Lập.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801148208576645",
        "text": "Nguyên văn, chương 325"
      }
    },
    {
      "id": "huyet-quang-va-o-long-doat",
      "title": "Huyết quang làm pháp khí mất linh tính thế nào?",
      "chapters": [
        326
      ],
      "body": "Những món pháp khí thông thường của đồng môn bị giữ trong huyết quang và không còn hoạt động như trước. Hàn Lập nhận định hộ thể ma quang có khả năng làm ô uế pháp khí, còn bộ Ô Long Đoạt của mình không sợ hiệu ứng này. Nhận định gắn với các vật xuất hiện trong cảnh, không chứng minh mọi pháp bảo đều miễn nhiễm.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801152503642245",
        "text": "Nguyên văn, chương 326"
      }
    },
    {
      "id": "dich-chuyen-tran-phap",
      "title": "Điên Đảo Ngũ Hành Trận có tác dụng dịch chuyển không?",
      "chapters": [
        329
      ],
      "body": "Việt Hoàng tưởng mình đã xuyên qua màn sáng và tới được chỗ Hàn Lập, nhưng ngay sau đó lại thấy bản thân nằm ở vị trí trên không trước đó. Nguyên tác mô tả sự dịch chuyển vị trí trong trận. Hiện tượng ấy bổ sung cho khả năng phòng hộ được thể hiện ở chương 327, chứ không chứng minh bộ trận có thể truyền tống tùy ý ra ngoài phạm vi.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801152503920773",
        "text": "Nguyên văn, chương 329"
      }
    },
    {
      "id": "huyen-am-kinh",
      "title": "Huyền Âm Kinh (玄阴经) liên quan gì tới Hắc Sát Giáo?",
      "chapters": [
        330
      ],
      "body": "Trong ngọc giản, Hàn Lập phát hiện nhiều pháp quyết của giáo phái đều nhắc đến Huyền Âm Kinh, nên anh nghi chúng cùng bắt nguồn từ đó. Anh chưa tìm thấy nguyên bộ kinh trong ngọc giản. Vì vậy không thể nói anh đã sở hữu hoặc tu luyện hoàn chỉnh Huyền Âm Kinh từ thời điểm này.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801152503986309",
        "text": "Nguyên văn, chương 330"
      }
    },
    {
      "id": "cong-phap-hac-sat-giao",
      "title": "Sát Yêu Quyết và Huyết Luyện Thần Quang thuộc về ai?",
      "chapters": [
        330
      ],
      "body": "Ngọc giản phân biệt ba pháp môn: Hắc Sát Tu La Công của tiểu Vương gia, Sát Yêu Quyết (煞妖决) của bốn Huyết Thị và Huyết Luyện Thần Quang (血炼神光) của Việt Hoàng. Chúng có liên hệ được gợi ý với Huyền Âm Kinh, nhưng không phải ba tên gọi thay thế của cùng một công pháp.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801152503986309",
        "text": "Nguyên văn, chương 330"
      },
      "related": {
        "href": "/bo-truyen/pham-nhan-tu-tien/kiem-soat-than-thuc-va-hac-sat-tu-la-cong/",
        "text": "Hắc Sát Tu La Công"
      }
    },
    {
      "id": "huyet-ngung-ngu-hanh-dan",
      "title": "Huyết Ngưng Ngũ Hành Đan (血凝五行丹) là gì?",
      "chapters": [
        330
      ],
      "body": "Năm viên đan mà Hàn Lập thu được chứa linh lực lớn. Theo ngọc giản, loại đan này được hình thành trong cơ thể người tu Sát Yêu Quyết, tương tự nội đan yêu thú; nó liên quan đến việc hóa yêu và Trúc Cơ không qua Trúc Cơ Đan của bốn Huyết Thị. Hàn Lập mới tìm hiểu công dụng ở đây, nên chưa thể kết luận nó bảo đảm Kết Đan.",
      "originalSource": {
        "href": "https://www.webnovel.com/book/22305390000123802/95801152503986309",
        "text": "Nguyên văn, chương 330"
      }
    }
  ]
},
];
