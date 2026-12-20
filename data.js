const questions = [
 
const questions = [
  {
    id: 1,
    q: "Phần mềm mô phỏng là phần mềm",
    a: [
      "Tái hiện các hiện tượng, quá trình, hệ thống của thế giới thực trên máy tính.",
      "Dùng để soạn thảo và định dạng văn bản.",
      "Dùng để quản lí tệp và thư mục trên máy tính.",
      "Dùng để gửi và nhận thư điện tử."
    ],
    correct: 0
  },
  {
    id: 2,
    q: "Mô phỏng trên máy tính là",
    a: [
      "Sao chép tệp từ máy tính này sang máy tính khác.",
      "Chụp ảnh màn hình máy tính.",
      "Vẽ tranh trang trí bằng máy tính.",
      "Dùng mô hình trên máy tính để tái hiện, dự đoán hoạt động của đối tượng hoặc hệ thống trong thế giới thực."
    ],
    correct: 3
  },
  {
    id: 3,
    q: "Phần mềm nào sau đây là phần mềm mô phỏng?",
    a: [
      "Phần mềm luyện lái xe ô tô với các tình huống giao thông trên máy tính.",
      "Phần mềm soạn thảo văn bản.",
      "Trình duyệt web.",
      "Phần mềm diệt virus."
    ],
    correct: 0
  },
  {
    id: 4,
    q: "Phần mềm nào sau đây KHÔNG phải là phần mềm mô phỏng?",
    a: [
      "Phần mềm mô phỏng dự báo thời tiết.",
      "Phần mềm mô phỏng chuyến bay.",
      "Phần mềm nghe nhạc.",
      "Phần mềm thí nghiệm ảo."
    ],
    correct: 2
  },
  {
    id: 5,
    q: "Trang web PhET cung cấp chủ yếu các mô phỏng về",
    a: [
      "Các thí nghiệm, hiện tượng khoa học tự nhiên và toán học.",
      "Trò chơi giải trí trực tuyến.",
      "Soạn thảo văn bản trực tuyến.",
      "Mua bán hàng hoá trực tuyến."
    ],
    correct: 0
  },
  {
    id: 6,
    q: "Trên trang web PhET, có thể tìm thấy các mô phỏng thuộc môn học nào?",
    a: ["Âm nhạc.", "Vật lí.", "Giáo dục thể chất.", "Mĩ thuật."],
    correct: 1
  },
  {
    id: 7,
    q: "Lợi ích nào sau đây KHÔNG phải là lợi ích của phần mềm mô phỏng?",
    a: [
      "Thay thế hoàn toàn thực tế, không bao giờ cần thực hành thật.",
      "Quan sát được những hiện tượng khó thấy trong thực tế.",
      "Giảm chi phí và tránh nguy hiểm khi làm thí nghiệm.",
      "Thay đổi được các thông số và lặp lại thí nghiệm nhiều lần."
    ],
    correct: 0
  },
  {
    id: 8,
    q: "Ích lợi của phần mềm mô phỏng là",
    a: [
      "Luôn cho kết quả chính xác tuyệt đối trong mọi trường hợp.",
      "Giúp tiết kiệm chi phí, thời gian và bảo đảm an toàn khi tìm hiểu các hiện tượng thực tế.",
      "Thay thế hoàn toàn vai trò của giáo viên.",
      "Sử dụng được mà không cần máy tính hay thiết bị số."
    ],
    correct: 1
  },
  {
    id: 9,
    q: "Một trung tâm đào tạo phi công cho học viên tập xử lí tình huống động cơ máy bay gặp sự cố bằng phần mềm mô phỏng buồng lái. Lí do chính là gì?",
    a: [
      "Phần mềm mô phỏng giúp máy bay thật bay nhanh hơn.",
      "Học viên không cần giáo viên hướng dẫn.",
      "Học viên được luyện tập tình huống nguy hiểm mà không gây rủi ro cho người và máy bay thật.",
      "Học viên không cần học lí thuyết về máy bay."
    ],
    correct: 2
  },
  {
    id: 10,
    q: "Trước khi xây một cây cầu, các kĩ sư dùng phần mềm mô phỏng để kiểm tra khả năng chịu gió bão. Lợi ích chính là gì?",
    a: [
      "Cây cầu được xây xong ngay lập tức.",
      "Không cần dùng vật liệu để xây cầu.",
      "Không cần kĩ sư giám sát khi thi công.",
      "Phát hiện điểm yếu của thiết kế để sửa trước khi xây thật, tiết kiệm chi phí và bảo đảm an toàn."
    ],
    correct: 3
  },
  {
    id: 11,
    q: "Khi mô phỏng chuyển động của Trái Đất quanh Mặt Trời, phần mềm cho phép tăng tốc để một năm trôi qua chỉ trong vài giây. Chức năng này giúp người học",
    a: [
      "Làm cho Trái Đất thật quay quanh Mặt Trời nhanh hơn.",
      "Thay đổi được quỹ đạo thật của Trái Đất.",
      "Quan sát trọn vẹn một quá trình diễn ra rất chậm trong thực tế chỉ trong thời gian ngắn.",
      "Không cần học kiến thức Địa lí, Vật lí nữa."
    ],
    correct: 2
  },
  {
    id: 12,
    q: "Phần mềm mô phỏng chuyển động của các phân tử chất khí khi được đun nóng giúp học sinh",
    a: [
      "Quan sát được hiện tượng quá nhỏ, không thể nhìn thấy trực tiếp trong thực tế.",
      "Nhìn thấy được phân tử bằng mắt thường ngoài đời.",
      "Làm nóng được chất khí thật.",
      "Không cần học môn Khoa học tự nhiên nữa."
    ],
    correct: 0
  },
  {
    id: 13,
    q: "Trong nhiệm vụ Tỉ lệ vàng trong ngôi sao năm cánh, tỉ lệ vàng φ có giá trị xấp xỉ bằng",
    a: ["3,142.", "1,618.", "1,414.", "2,718."],
    correct: 1
  },
  {
    id: 14,
    q: "Trong mô phỏng Chuyển hoá năng lượng, để tạo ra điện năng từ dòng nước chảy, cần dùng thiết bị nào?",
    a: ["Máy phát điện.", "Bóng đèn.", "Tấm pin mặt trời.", "Ấm đun nước."],
    correct: 0
  },
  {
    id: 15,
    q: "Để đo cường độ dòng điện chạy qua bóng đèn thì ampe kế phải được mắc",
    a: [
      "Song song với bóng đèn.",
      "Trực tiếp vào hai cực của pin, không qua bóng đèn.",
      "Nối tiếp với bóng đèn.",
      "Đặt cạnh mạch điện, không cần nối dây."
    ],
    correct: 2
  },
  {
    id: 16,
    q: "Trong mô phỏng lắp mạch điện, dụng cụ dùng để đo cường độ dòng điện là",
    a: ["Vôn kế.", "Ampe kế.", "Nhiệt kế.", "Công tắc."],
    correct: 1
  },
  {
    id: 17,
    q: "Nhận định nào sau đây đúng về việc mô phỏng thế giới thực nhờ máy tính?",
    a: [
      "Luôn cho kết quả giống hệt thực tế trong mọi trường hợp.",
      "Chỉ dùng được trong lĩnh vực giải trí.",
      "Giúp con người khám phá tri thức, kiểm tra giả thuyết và tìm cách giải quyết vấn đề trước khi làm thật.",
      "Chỉ các nhà khoa học mới sử dụng được."
    ],
    correct: 2
  },
  {
    id: 18,
    q: "Khi khai thác phần mềm mô phỏng, học sinh có thể",
    a: [
      "Bỏ qua việc học kiến thức lí thuyết.",
      "Chỉ xem mà không tương tác được với mô phỏng.",
      "Thay đổi được các quy luật của tự nhiên.",
      "Tự tiến hành thí nghiệm, thay đổi điều kiện để kiểm chứng kiến thức và rút ra kết luận."
    ],
    correct: 3
  },
  {
    id: 19,
    q: "Ánh sáng Mặt Trời chiếu vào tấm pin mặt trời, tấm pin nối với bóng đèn làm đèn sáng. Quá trình chuyển hoá năng lượng là",
    a: [
      "Điện năng → quang năng → cơ năng.",
      "Quang năng → điện năng → quang năng và nhiệt năng.",
      "Nhiệt năng → cơ năng → điện năng.",
      "Hoá năng → điện năng → cơ năng."
    ],
    correct: 1
  },
  {
    id: 20,
    q: "Một người đạp xe làm quay máy phát điện, máy phát điện nối với bóng đèn. Chuỗi chuyển hoá năng lượng là",
    a: [
      "Điện năng → cơ năng → quang năng.",
      "Quang năng → điện năng → cơ năng.",
      "Nhiệt năng → hoá năng → điện năng.",
      "Hoá năng → cơ năng → điện năng → quang năng và nhiệt năng."
    ],
    correct: 3
  },
  {
    id: 21,
    q: "Mạch điện có công tắc K đang đóng và ampe kế chỉ 0,50 A. Nhận định nào đúng?",
    a: [
      "Ampe kế mắc nối tiếp với bóng đèn, cường độ dòng điện chạy qua bóng đèn là 0,50 A.",
      "Ampe kế mắc song song với bóng đèn và đo hiệu điện thế giữa hai đầu bóng đèn.",
      "Ampe kế cho biết hiệu điện thế của pin là 0,50 V.",
      "Nếu mở công tắc K thì ampe kế vẫn chỉ 0,50 A."
    ],
    correct: 0
  },
  {
    id: 22,
    q: "Mạch điện có công tắc K đang mở và ampe kế chỉ 0,00 A. Giải thích nào đúng?",
    a: [
      "Ampe kế đã bị hỏng.",
      "Mạch điện hở nên không có dòng điện chạy qua bóng đèn và ampe kế.",
      "Bóng đèn đang sáng mạnh nhất.",
      "Pin đang được nạp thêm điện."
    ],
    correct: 1
  },
  {
    id: 23,
    q: "Cạnh AB = 5,00 cm và đường chéo AC = 8,09 cm. Kết luận nào đúng?",
    a: [
      "Tỉ số AC : AB ≈ 0,618, nên AC ngắn hơn AB.",
      "Tỉ số AC : AB bằng hiệu AC – AB = 3,09.",
      "Tỉ số AC : AB bằng tổng AC + AB = 13,09.",
      "Tỉ số AC : AB ≈ 1,618, bằng tỉ lệ vàng."
    ],
    correct: 3
  },
  {
    id: 24,
    q: "Biết tỉ số đường chéo và cạnh ngũ giác đều bằng φ ≈ 1,618. Nếu cạnh AB = 6 cm thì đường chéo AC khoảng",
    a: ["3,7 cm.", "7,6 cm.", "9,7 cm.", "12,0 cm."],
    correct: 2
  },
  {
    id: 25,
    q: "Có thể đính kèm những loại tệp nào vào sơ đồ tư duy?",
    a: [
      "Chỉ đính kèm được tệp văn bản.",
      "Chỉ đính kèm được hình ảnh.",
      "Không đính kèm được bất kì tệp nào.",
      "Văn bản, hình ảnh, video, trang tính."
    ],
    correct: 3
  },
  {
    id: 26,
    q: "Trong sơ đồ tư duy, thông tin chi tiết như bảng số liệu, ảnh, video có thể được đưa vào bằng cách",
    a: [
      "Đính kèm tệp vào chủ đề (nhánh) tương ứng.",
      "Chỉ có thể gõ lại toàn bộ bằng tay.",
      "Không thể đưa vào sơ đồ tư duy.",
      "In ra giấy rồi dán vào màn hình."
    ],
    correct: 0
  },
  {
    id: 27,
    q: "Ưu điểm của việc dùng sơ đồ tư duy để trình bày thông tin khi trao đổi, hợp tác là",
    a: [
      "Chứa được thật nhiều chữ, càng dài càng tốt.",
      "Thể hiện ý chính và mối quan hệ giữa các ý một cách trực quan, dễ theo dõi.",
      "Không cần sắp xếp các ý theo chủ đề.",
      "Chỉ dùng được khi làm việc một mình."
    ],
    correct: 1
  },
  {
    id: 28,
    q: "Bài trình chiếu giúp trao đổi thông tin hiệu quả vì",
    a: [
      "Chỉ chứa toàn chữ.",
      "Không cần người trình bày.",
      "Trình bày ngắn gọn, kết hợp chữ, hình ảnh, biểu đồ, video giúp người nghe dễ hiểu.",
      "Dùng được ngay mà không cần chuẩn bị."
    ],
    correct: 2
  },
  {
    id: 29,
    q: "Để thể hiện tỉ lệ phần trăm của từng thành phần trong một tổng thể, nên dùng loại biểu đồ nào?",
    a: [
      "Biểu đồ cột.",
      "Biểu đồ đường.",
      "Bảng số liệu.",
      "Biểu đồ hình quạt tròn."
    ],
    correct: 3
  },
  {
    id: 30,
    q: "Để thể hiện sự thay đổi của một đại lượng theo thời gian, nên dùng",
    a: [
      "Biểu đồ đường.",
      "Biểu đồ hình quạt tròn.",
      "Một đoạn văn bản.",
      "Một bức ảnh."
    ],
    correct: 0
  },
  {
    id: 31,
    q: "Biểu đồ cột thích hợp nhất để",
    a: [
      "Thể hiện tỉ lệ phần trăm của từng phần trong tổng thể.",
      "Ghi lại âm thanh, lời nói.",
      "So sánh số liệu giữa các đối tượng.",
      "Thay thế toàn bộ nội dung chữ trong bài trình chiếu."
    ],
    correct: 2
  },
  {
    id: 32,
    q: "Biểu đồ hình quạt tròn thích hợp nhất để",
    a: [
      "Thể hiện sự thay đổi theo thời gian.",
      "Thể hiện tỉ lệ phần trăm của các thành phần trong một tổng thể.",
      "Ghi lại âm thanh, lời nói.",
      "Thay thế toàn bộ nội dung chữ trong bài trình chiếu."
    ],
    correct: 1
  },
  {
    id: 33,
    q: "Khi sử dụng hình ảnh, video lấy từ Internet để đưa vào bài trình chiếu, em cần",
    a: [
      "Ghi rõ nguồn và chỉ dùng tư liệu được phép sử dụng.",
      "Lấy bất kì, không cần ghi nguồn.",
      "Xoá tên tác giả trên ảnh rồi ghi tên mình.",
      "Chèn càng nhiều video càng tốt."
    ],
    correct: 0
  },
  {
    id: 34,
    q: "Khi chèn video vào bài trình chiếu, cần lưu ý điều gì?",
    a: [
      "Video càng dài càng tốt.",
      "Video ngắn gọn, đúng nội dung, rõ hình, rõ tiếng và ghi nguồn.",
      "Chọn video có nhiều quảng cáo.",
      "Chèn nhiều video vào cùng một trang chiếu."
    ],
    correct: 1
  },
  {
    id: 35,
    q: "Thư viện thống kê số lượt mượn sách từ tháng 9 đến tháng 12 lần lượt là 120, 150, 135, 190. Muốn thấy rõ xu hướng tăng giảm, nên dùng",
    a: [
      "Biểu đồ hình quạt tròn.",
      "Bốn bức ảnh chụp thư viện.",
      "Một đoạn video dài 15 phút về thư viện.",
      "Biểu đồ đường biểu diễn số lượt mượn theo tháng."
    ],
    correct: 3
  },
  {
    id: 36,
    q: "Khảo sát 40 học sinh: đi bộ 10 bạn, xe đạp 18 bạn, xe buýt 4 bạn, bố mẹ đưa đón 8 bạn. Để thể hiện phần trăm mỗi phương tiện, nên dùng",
    a: [
      "Biểu đồ đường.",
      "40 bức ảnh của 40 học sinh.",
      "Biểu đồ hình quạt tròn.",
      "Một đoạn video dài 20 phút."
    ],
    correct: 2
  },
  {
    id: 37,
    q: "Nhóm em làm bài trình chiếu giới thiệu quá trình hạt đậu nảy mầm và lớn lên trong 10 ngày. Cách sử dụng video hợp lí nhất là",
    a: [
      "Chèn video quay liên tục suốt 10 ngày.",
      "Chèn một video ngắn khoảng 30 giây ghép từ ảnh chụp mỗi ngày (tua nhanh).",
      "Chèn 10 video, mỗi video dài 20 phút.",
      "Không dùng hình ảnh, video mà chỉ dùng chữ."
    ],
    correct: 1
  },
  {
    id: 38,
    q: "Nhóm em làm bài trình chiếu hướng dẫn sơ cứu khi bị chảy máu cam. Cách sử dụng hình ảnh, video hợp lí nhất là",
    a: [
      "Chèn video ngắn khoảng 1 phút hoặc chuỗi ảnh minh hoạ từng bước, kèm chú thích ngắn.",
      "Chèn một video dài 30 phút.",
      "Chỉ dùng ảnh hoạt hình vui nhộn không liên quan đến nội dung.",
      "Không dùng hình ảnh, video mà chỉ dùng chữ."
    ],
    correct: 0
  },
  {
    id: 39,
    q: "Chức năng chính của phần mềm làm video là",
    a: [
      "Tính toán, xử lí bảng số liệu.",
      "Vẽ sơ đồ mạch điện.",
      "Ghép ảnh, đoạn phim, thêm chữ, âm thanh để tạo thành một video hoàn chỉnh.",
      "Gửi và nhận thư điện tử."
    ],
    correct: 2
  },
  {
    id: 40,
    q: "Phần mềm làm video KHÔNG có chức năng nào sau đây?",
    a: [
      "Thêm chữ vào video.",
      "Tính tổng điểm bằng công thức.",
      "Thêm nhạc nền.",
      "Cắt bớt đoạn phim."
    ],
    correct: 1
  },
  {
    id: 41,
    q: "Trong phần mềm Video Editor, để bắt đầu làm một video mới, em chọn",
    a: [
      "Finish video.",
      "Background music.",
      "New video project.",
      "Text."
    ],
    correct: 2
  },
  {
    id: 42,
    q: "Trong phần mềm Video Editor, sau khi hoàn thành dự án, để xuất thành tệp video em chọn",
    a: [
      "Finish video.",
      "New video project.",
      "Add.",
      "Trim."
    ],
    correct: 0
  },
  {
    id: 43,
    q: "Trong phần mềm Video Editor, khu vực để sắp xếp thứ tự các ảnh, đoạn phim của dự án gọi là",
    a: [
      "Thư viện dự án (Project library).",
      "Khung xem trước (Preview).",
      "Nhạc nền (Background music).",
      "Bảng phân cảnh (Storyboard)."
    ],
    correct: 3
  },
  {
    id: 44,
    q: "Trong phần mềm Video Editor, để đưa ảnh, đoạn phim từ máy tính vào thư viện dự án, em chọn",
    a: [
      "Background music.",
      "Filters.",
      "Add (Thêm).",
      "Text."
    ],
    correct: 2
  },
  {
    id: 45,
    q: "Trong phần mềm Video Editor, để thêm nhạc nền cho video, em chọn",
    a: [
      "Trim.",
      "Split.",
      "Filters.",
      "Background music."
    ],
    correct: 3
  },
  {
    id: 46,
    q: "Trong phần mềm Video Editor, chức năng Text dùng để",
    a: [
      "Thêm nhạc nền.",
      "Cắt bớt đoạn phim.",
      "Thêm chữ lên ảnh hoặc đoạn phim.",
      "Tăng tốc độ phát."
    ],
    correct: 2
  },
  {
    id: 47,
    q: "Một đoạn phim dài 20 giây, muốn giữ lại phần từ giây thứ 5 đến giây thứ 12. Chức năng phù hợp nhất là",
    a: [
      "Split (tách đoạn phim).",
      "Text (thêm chữ).",
      "Filters (bộ lọc màu).",
      "Trim (cắt bớt phần đầu, phần cuối)."
    ],
    correct: 3
  },
  {
    id: 48,
    q: "Muốn chia một đoạn phim dài thành hai đoạn để chèn một bức ảnh vào giữa. Chức năng phù hợp nhất là",
    a: [
      "Split (tách đoạn phim).",
      "Trim (cắt bớt).",
      "Text (thêm chữ).",
      "Filters (bộ lọc màu)."
    ],
    correct: 0
  },
  {
    id: 49,
    q: "Có 10 bức ảnh và muốn làm video dài đúng 30 giây, mỗi ảnh hiện trong thời gian như nhau. Cần đặt thời lượng mỗi ảnh bao nhiêu và dùng chức năng nào?",
    a: [
      "10 giây, dùng Trim.",
      "3 giây, dùng Split.",
      "3 giây, dùng Duration (thời lượng).",
      "30 giây, dùng Duration."
    ],
    correct: 2
  },
  {
    id: 50,
    q: "Trong Video Editor, đưa 8 bức ảnh vào bảng phân cảnh, mỗi ảnh 5 giây, thêm thẻ tiêu đề dài 4 giây ở đầu. Video hoàn chỉnh dài bao nhiêu giây?",
    a: ["40 giây.", "44 giây.", "17 giây.", "48 giây."],
    correct: 1
  }
];

// Tổng số câu hỏi
const totalQuestions = questions.length;
];
