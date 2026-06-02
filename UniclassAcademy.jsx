import React, { useState, useEffect, useRef } from "react";

const LESSONS = [{"week": 1, "title": "Tư duy cốt lõi & Chuyển hóa mô thức", "tagline": "Bản đồ không phải là lãnh thổ", "duration": "90 phút", "sections": {"intro": "Đây là buổi học quan trọng nhất, đặt nền móng cho toàn bộ hành trình 8 tuần của chúng ta. Nếu bạn muốn xây dựng một tòa nhà cao tầng (sự nghiệp và cuộc sống), thì hôm nay chính là lúc chúng ta kiểm tra nền đất.\n\nHãy tưởng tượng bạn đang bị đau đầu dữ dội do làm việc quá sức và stress. Bạn có hai lựa chọn: Một là uống thuốc giảm đau để hết đau ngay lập tức; hai là đi khám tổng quát để tìm ra nguyên nhân gốc rễ (có thể do thiếu ngủ, do áp lực từ cách quản lý sai lầm, hoặc do chế độ ăn uống).\n\nTrong lãnh đạo và quản trị cuộc sống, hầu hết chúng ta đều chọn cách \"uống thuốc giảm đau\". Chúng ta tìm kiếm các mẹo giao tiếp, các công thức thành công nhanh chóng, các kỹ thuật quản lý thời gian để \"xử lý\" các mối quan hệ. Nhưng, Stephen R. Covey đã chỉ ra một sự thật cay đắng: Những giải pháp nhanh chóng đó chỉ giải quyết triệu chứng, không giải quyết được căn bệnh.\n\nTại sao bạn cứ cố gắng thay đổi người khác, thay đổi nhân viên, thay đổi bạn đời mà kết quả vẫn không như ý? Có lẽ vấn đề không nằm ở \"kỹ thuật\", mà nằm ở \"mô thức\" (paradigm) của chính bạn. Hôm nay, chúng ta sẽ bắt đầu \"phẫu thuật\" mô thức đó.", "core": "**1. Mô thức (Paradigm): Bản đồ không phải là lãnh thổ**\n\nBạn hãy hình dung mô thức như một chiếc kính lạm mà bạn đeo vào mắt. Nếu tròng kính của bạn bị trầy xước, bạn sẽ nhìn thế giới bị trầy xước.\n\n- **Định nghĩa:** Mô thức là cách chúng ta nhìn nhận, cảm nhận và hiểu về thế giới. Nó không phải là bản thân thế giới đó, mà là \"bản đồ\" của chúng ta về thế giới.\n\n- **Ví dụ:** Nếu bạn tin rằng \"nhân viên chỉ làm việc khi bị giám sát chặt chẽ\", bạn sẽ luôn kiểm soát họ. Nhân viên cảm thấy bị nghi ngờ, họ sẽ làm việc đối phó, và kết quả là họ càng thiếu tự giác. Bạn nhìn thấy sự lười biếng của họ và khẳng định: \"Đúng là phải kiểm soát mới làm!\". Bạn bị mắc kẹt trong vòng lặp của chính mình.\n\n**2. Nguyên tắc (Principles) vs. Giá trị (Values)**\n\nĐây là sự nhầm lẫn lớn nhất của hầu hết các nhà lãnh đạo:\n\n- **Nguyên tắc (Principles):** Là các quy luật tự nhiên, khách quan, không thay đổi (như trọng lực). Ví dụ: Sự chính trực, công bằng, lòng tin, trách nhiệm. Dù bạn có tin hay không, chúng vẫn tồn tại và chi phối kết quả.\n\n- **Giá trị (Values):** Là những điều chủ quan từ bên trong chúng ta. Giá trị giống như tấm bản đồ. Nếu bản đồ của bạn không khớp với lãnh thổ thực tế (các nguyên tắc), bạn chắc chắn sẽ đi lạc.\n\n- **Tư duy cốt lõi:** Đừng cố gắng thay đổi nguyên tắc để phù hợp với giá trị cá nhân. Hãy thay đổi giá trị cá nhân (bản đồ) của bạn để hòa hợp với nguyên tắc (lãnh thổ).\n\n**3. Cách tiếp cận \"Từ trong ra ngoài\" (Inside-Out)**\n\nCovey khẳng định: \"Sự thay đổi có ý nghĩa phải bắt đầu từ chính bản thân bạn\".\n\n- Nếu bạn muốn đội ngũ tin tưởng mình, bạn phải là người đáng tin trước.\n\n- Nếu bạn muốn gia đình hạnh phúc, bạn phải là người mang lại sự bình yên trước.\n\n- \"Từ trong ra ngoài\" có nghĩa là chúng ta không cố gắng thay đổi hành vi của người khác bằng các kỹ thuật gây ảnh hưởng, mà thay đổi bản thân để trở thành người dẫn dắt.", "deep": "**Góc nhìn 1: Đạo đức nhân cách (Character Ethic) vs. Đạo đức kỹ năng (Personality Ethic)**\n\nCovey đưa ra một sự phân biệt cực kỳ sắc bén:\n\n- **Đạo đức kỹ năng:** Tập trung vào các kỹ thuật giao tiếp, hình ảnh cá nhân, các chiêu trò thuyết phục. Nó giúp tạo ấn tượng nhất thời nhưng không bền vững.\n\n- **Đạo đức nhân cách:** Tập trung vào những tố chất cốt lõi: sự chính trực, lòng khiêm tốn, lòng can đảm. Đây là nền tảng của niềm tin. Niềm tin là \"chất keo\" kết dính mọi tổ chức.\n\n- *Câu hỏi cho bạn:* Khi bạn thành công, mọi người tin bạn vì bạn giỏi \"diễn thuyết\" hay vì bạn thực sự \"đáng tin\"?\n\n**Góc nhìn 2: Quy luật \"gieo và gặt\" trong lãnh đạo**\n\nChúng ta thường muốn \"gặt\" (kết quả nhanh, nhân viên giỏi, lợi nhuận cao) mà bỏ qua khâu \"gieo\" (trồng trọt, tưới nước, chăm sóc).\n\n- Không thể gặt lúa vào mùa đông nếu bạn không gieo vào mùa xuân.\n\n- Lãnh đạo theo nguyên tắc đòi hỏi sự kiên nhẫn. Sự thay đổi không đến sau một đêm, mà đến từ sự tích lũy của những hành động nhỏ dựa trên nguyên tắc.", "apply": "Để chuyển hóa từ hôm nay, hãy thực hành quy trình \"Tự vấn mô thức\":\n\n- **Bước 1: Nhận diện mô thức hiện tại.** Viết ra một vấn đề mà bạn đang gặp bế tắc (với nhân viên, con cái, hoặc bản thân). Tự hỏi: \"Tôi đang nhìn nhận vấn đề này qua 'chiếc kính' nào? Có giả định nào sai lầm không?\".\n\n- **Bước 2: Đối chiếu với nguyên tắc.** Hãy liệt kê các nguyên tắc khách quan liên quan đến vấn đề đó (ví dụ: công bằng, trung thực, tôn trọng). Mô thức của bạn có đang đi ngược lại những nguyên tắc này không?.\n\n- **Bước 3: Điều chỉnh (Thay đổi bản đồ).** Viết lại cách bạn sẽ nhìn nhận vấn đề nếu bạn tuân thủ các nguyên tắc đó. (Ví dụ: Thay vì nghĩ nhân viên lười, hãy nghĩ mình chưa tạo môi trường để họ cống hiến) .\n\n- **Bước 4: Hành động \"từ trong ra ngoài\".** Thay vì yêu cầu người khác làm gì, hãy hỏi: \"Tôi cần phải trở thành người như thế nào để người khác tự nguyện làm điều đó?\".", "mistakes": "- **Sai lầm 1: Tư duy \"Viên thuốc giảm đau\" (Quick Fix).** Đừng mong chờ sau 1 ngày học xong, mọi vấn đề sẽ biến mất. Lãnh đạo theo nguyên tắc là quá trình rèn luyện tính cách cả đời.\n\n- **Sai lầm 2: Chỉ học \"cái gì\" mà quên \"làm thế nào\".** Bạn biết nguyên tắc là tốt, nhưng nếu không áp dụng vào các thói quen hành động hàng ngày, nó vẫn chỉ là lý thuyết suông.\n\n- **Sai lầm 3: Đổ lỗi.** Khi kết quả không tốt, đừng vội nhìn ra ngoài (hoàn cảnh, nhân viên, thị trường). Hãy nhìn vào gương và tự hỏi: \"Mình đã làm gì để góp phần vào kết quả này?\".", "summary": "Hãy dành 15 phút cuối ngày hôm nay để viết ra 1 tình huống mà bạn đã cố gắng \"thay đổi người khác\" trong tuần qua. Sau đó, hãy viết lại cách bạn sẽ giải quyết tình huống đó nếu áp dụng nguyên tắc \"từ trong ra ngoài\".\n\n*Chúc bạn có một buổi tối suy ngẫm sâu sắc!*"}, "video": "18J5ePw43Jy1MRDwojekP8VR3PamzBO7o", "infographic": "1zg-4DiOUFzO8O7acxbAbw74YNnOZVLeg", "quiz": [{"q": "“Mô thức” (paradigm) được ví như gì?", "opts": ["Bản thân thế giới khách quan", "Tấm bản đồ / chiếc kính qua đó ta nhìn thế giới", "Một kỹ thuật giao tiếp", "Một loại thuốc giảm đau"], "a": 1}, {"q": "Cách tiếp cận “Từ trong ra ngoài” (Inside-Out) nghĩa là gì?", "opts": ["Thay đổi người khác bằng kỹ thuật gây ảnh hưởng", "Bắt đầu thay đổi từ chính bản thân mình", "Tập trung vào kết quả bên ngoài trước", "Áp dụng các mẹo nhanh"], "a": 1}, {"q": "Khác biệt cốt lõi giữa “Nguyên tắc” và “Giá trị”?", "opts": ["Nguyên tắc chủ quan, giá trị khách quan", "Nguyên tắc là quy luật tự nhiên khách quan; giá trị là điều chủ quan bên trong", "Cả hai đều thay đổi theo thời gian", "Hai khái niệm giống hệt nhau"], "a": 1}, {"q": "Khi giá trị cá nhân không khớp với nguyên tắc, ta nên?", "opts": ["Thay đổi nguyên tắc cho hợp giá trị", "Phớt lờ cả hai", "Thay đổi giá trị cá nhân để hòa hợp với nguyên tắc", "Chờ hoàn cảnh tự thay đổi"], "a": 2}, {"q": "“Đạo đức nhân cách” (Character Ethic) tập trung vào?", "opts": ["Kỹ thuật giao tiếp, hình ảnh, chiêu trò", "Sự chính trực, khiêm tốn, can đảm", "Ấn tượng nhất thời", "Tốc độ xử lý công việc"], "a": 1}, {"q": "Theo Covey, “niềm tin” là gì đối với tổ chức?", "opts": ["Một khoản chi phí", "Chất keo kết dính mọi tổ chức", "Một khẩu hiệu", "Một chính sách nhân sự"], "a": 1}, {"q": "Quy luật “gieo và gặt” trong lãnh đạo nhắc nhở điều gì?", "opts": ["Có thể gặt mà không cần gieo", "Kết quả luôn đến ngay lập tức", "Thay đổi đòi hỏi kiên nhẫn, tích lũy từ hành động nhỏ", "Chỉ cần tập trung vào việc gặt"], "a": 2}, {"q": "Câu chuyện “viên thuốc giảm đau” minh họa sai lầm nào?", "opts": ["Tìm giải pháp nhanh chỉ xử lý triệu chứng, bỏ qua gốc rễ", "Không bao giờ được uống thuốc", "Luôn phải đi khám tổng quát", "Bỏ qua mọi vấn đề"], "a": 0}, {"q": "Bước cuối của quy trình “Tự vấn mô thức” là gì?", "opts": ["Đổ lỗi cho hoàn cảnh", "Hành động “từ trong ra ngoài” — hỏi mình cần trở thành người thế nào", "Yêu cầu người khác thay đổi trước", "Tạm gác vấn đề lại"], "a": 1}, {"q": "Sai lầm “tư duy Quick Fix” là gì?", "opts": ["Rèn luyện tính cách cả đời", "Mong mọi vấn đề biến mất ngay sau một buổi học", "Áp dụng nguyên tắc đều đặn mỗi ngày", "Tự nhìn lại bản thân"], "a": 1}]}, {"week": 2, "title": "Làm chủ bản thân & Tính chủ động", "tagline": "Bạn là kiến trúc sư của cuộc đời mình", "duration": "90 phút", "sections": {"intro": "Hôm qua chúng ta đã cùng nhau đặt nền móng với việc \"nhìn lại bản đồ tư duy\" (mô thức). Hôm nay, chúng ta sẽ bước một bước tiến lớn: **Làm chủ bản thân thông qua Tính chủ động**. Đây là thói quen nền tảng số 1 của bất kỳ nhà lãnh đạo hiệu quả nào. Nếu bạn không làm chủ được bản thân, bạn không thể làm chủ được bất kỳ ai khác.\n\nHãy tưởng tượng vào một buổi sáng thứ Hai, bạn thức dậy và thấy trời mưa tầm tã, đường thì tắc nghẽn, và bạn nhận được một email từ sếp phàn nàn về dự án mà bạn đã rất nỗ lực.\n\nPhản ứng tự nhiên của chúng ta thường là: \"Thật là một ngày tồi tệ!\", \"Tại sao chuyện này lại xảy ra với mình?\", hoặc bạn trở nên cáu gắt với vợ/chồng hoặc con cái trước khi đi làm. Chúng ta coi mình là **nạn nhân** của hoàn cảnh.\n\nNhưng, Stephen R. Covey đặt ra một câu hỏi cốt tử: **\"Giữa tác nhân (sự việc bên ngoài) và phản ứng (hành động của bạn), có một khoảng trống. Trong khoảng trống đó, bạn có quyền tự do lựa chọn.\"**\n\nHôm nay, chúng ta sẽ học cách \"làm chủ\" khoảng trống đó để trở thành người chủ động thực thụ, thay vì là người bị động để hoàn cảnh dẫn dắt.", "core": "**1. Định nghĩa lại \"Tính chủ động\" (Proactivity)**\n\nNhiều người hiểu lầm \"chủ động\" là nhanh nhảu, xông xáo. Không hẳn vậy.\n\nTrong ngôn ngữ của Covey, **Tính chủ động là khả năng chịu trách nhiệm về cuộc đời mình (Response-ability).**\n\n- **Responsibility = Response (Phản ứng) + Ability (Khả năng).**\n\n- Nó là khả năng lựa chọn phản ứng của bạn dựa trên các nguyên tắc và giá trị, thay vì dựa trên cảm xúc nhất thời hay hoàn cảnh bên ngoài.\n\n**2. Vòng tròn Quan tâm và Vòng tròn Ảnh hưởng**\n\nĐây là công cụ quan trọng nhất của ngày hôm nay. Hãy tưởng tượng bạn có hai vòng tròn đồng tâm:\n\n- **Vòng tròn Quan tâm (Circle of Concern):** Chứa tất cả những điều bạn quan tâm nhưng không thể kiểm soát (Thời tiết, nền kinh tế, chính sách công ty, thái độ của người khác, quá khứ).\n\n- **Vòng tròn Ảnh hưởng (Circle of Influence):** Chứa những điều bạn thực sự có thể làm, có thể thay đổi (Thái độ của chính mình, kỹ năng của bản thân, cách mình ứng xử, giải pháp mình đề xuất).\n\n**Người chủ động (Proactive):** Tập trung năng lượng vào *Vòng tròn Ảnh hưởng*. Khi đó, vòng tròn này sẽ ngày càng mở rộng ra.\n\n**Người thụ động (Reactive):** Tập trung năng lượng vào *Vòng tròn Quan tâm*. Khi đó, họ cảm thấy bất lực, cay đắng và vòng tròn ảnh hưởng của họ bị thu hẹp lại.", "deep": "**Góc nhìn 1: Ngôn ngữ kiến tạo thực tại**\n\nBạn có bao giờ để ý cách chúng ta nói chuyện không?\n\n- **Ngôn ngữ thụ động:** \"Tôi buộc phải làm vậy\", \"Anh ta làm tôi phát điên\", \"Tôi không có lựa chọn nào khác\", \"Nếu như...\". Kiểu ngôn ngữ này biến bạn thành nạn nhân. Bạn đang chuyển giao quyền kiểm soát cuộc đời mình cho người khác hoặc hoàn cảnh.\n\n- **Ngôn ngữ chủ động:** \"Tôi chọn cách làm khác\", \"Tôi có thể kiểm soát cảm xúc của mình\", \"Hãy xem các phương án khác\", \"Tôi sẽ...\". Kiểu ngôn ngữ này khẳng định bạn là người nắm tay lái.\n\n**Góc nhìn 2: Khoảng cách giữa \"Tác nhân\" và \"Phản ứng\"**\n\nĐây là đỉnh cao của sự làm chủ bản thân. Khi một sự việc không hay xảy ra (ví dụ: bị sếp mắng oan), một người thụ động sẽ phản ứng ngay lập tức (giải thích, cãi lại, hoặc giận dỗi).\n\nNgười chủ động sẽ sử dụng \"khoảng trống\" đó để:\n\n- **Dừng lại (Pause):** Hít thở sâu.\n\n- **Quan sát (Observe):** \"Mình đang cảm thấy giận dữ, tại sao?\".\n\n- **Lựa chọn (Choose):** \"Mình có thể cãi lại, nhưng nó sẽ làm hỏng quan hệ. Mình nên lắng nghe và trình bày bằng số liệu sau khi sếp bình tĩnh\".\n\nSự khác biệt giữa một người lãnh đạo vĩ đại và một nhân viên bình thường chính là khả năng sử dụng \"khoảng trống\" này.", "apply": "Để trở thành người chủ động, bạn cần tập luyện mỗi ngày:\n\n**Bước 1: \"Kiểm toán\" ngôn ngữ trong 24 giờ**\n\nHãy lắng nghe chính mình khi nói. Khi bạn thấy mình nói \"Tôi phải...\" hay \"Anh ấy làm tôi...\", hãy dừng lại ngay lập tức và sửa câu đó thành: \"Tôi chọn...\" hoặc \"Tôi chịu trách nhiệm về cách mình phản ứng với...\".\n\n**Bước 2: Vẽ vòng tròn ảnh hưởng**\n\nKhi bạn gặp một vấn đề gây stress (ví dụ: Đồng nghiệp làm việc kém chất lượng khiến bạn vất vả):\n\n- *Vòng tròn quan tâm:* \"Đồng nghiệp này thật tệ\", \"Tại sao công ty lại tuyển người như vậy?\".\n\n- *Vòng tròn ảnh hưởng:* \"Mình có thể giúp họ hiểu cách làm?\", \"Mình có thể bàn bạc với họ để phân chia lại công việc?\", \"Mình có thể tập trung làm tốt phần của mình trước?\".\n\n- **Hành động:** Chỉ tập trung vào những việc trong vòng tròn ảnh hưởng.\n\n**Bước 3: Thực hành \"Thử thách 30 ngày\"**\n\nTrong 30 ngày tới, hãy cam kết làm việc *chỉ* trong phạm vi vòng tròn ảnh hưởng của bạn. Đừng cố gắng thay đổi những thứ nằm ngoài tầm kiểm soát của bạn. Sự bình an nội tâm sẽ đến từ việc bạn chấp nhận những gì không thể thay đổi và nỗ lực hết mình cho những gì có thể.\n\n**Bước 4: Nhận trách nhiệm về những thất bại**\n\nKhi mắc lỗi, thay vì tìm lý do đổ lỗi cho người khác hoặc hoàn cảnh, hãy nói: \"Tôi đã sai ở đâu, và lần sau tôi sẽ làm gì để tốt hơn?\". Đây là đỉnh cao của sự chủ động.", "mistakes": "- **Sai lầm 1: Nhầm lẫn giữa \"Chủ động\" và \"Bướng bỉnh\".**\n\nChủ động không có nghĩa là bạn luôn đúng hoặc luôn phải làm theo ý mình. Chủ động nghĩa là bạn chịu trách nhiệm về hậu quả của những lựa chọn của mình. Đôi khi sự chủ động nghĩa là biết lắng nghe và chấp nhận ý kiến người khác một cách tích cực.\n\n- **Sai lầm 2: Cố gắng kiểm soát người khác.**\n\nBạn không thể kiểm soát người khác (đó là Vòng tròn Quan tâm). Nếu bạn cố gắng \"nắn\" người khác theo ý mình, bạn sẽ thất bại và kiệt sức. Bạn chỉ có thể ảnh hưởng đến họ bằng cách làm gương (làm tốt Vòng tròn Ảnh hưởng của bạn).\n\n- **Sai lầm 3: Sự tự trách móc.**\n\nNhận trách nhiệm không phải là tự dằn vặt bản thân. Đó là sự tỉnh táo để nhìn nhận lỗi sai và sửa chữa. Nếu bạn thấy mình rơi vào trạng thái tội lỗi, hãy dừng lại, đó là sự thụ động trong tâm trí.", "summary": "Để kết thúc buổi học hôm nay, tôi muốn bạn làm một bài tập nhỏ:\n\n- Hãy lấy một tờ giấy, kẻ hai vòng tròn: Vòng tròn Quan tâm và Vòng tròn Ảnh hưởng.\n\n- Liệt kê 3 vấn đề đang khiến bạn \"đau đầu\" nhất hiện nay vào Vòng tròn Quan tâm.\n\n- Tìm ra ít nhất 1 hành động cụ thể cho mỗi vấn đề đó mà bạn *có thể trực tiếp thực hiện ngay ngày mai* để cải thiện tình hình, rồi viết vào Vòng tròn Ảnh hưởng.\n\n**Lời kết:**\n\nLàm chủ bản thân là con đường không có đích đến, nó là một cuộc hành trình. Có những ngày bạn sẽ thấy mình \"thụ động\" – không sao cả, hãy nhận diện nó, cười với nó và quay lại với sự chủ động. Bạn không phải là sản phẩm của hoàn cảnh, bạn là sản phẩm của những **lựa chọn** của mình.\n\nHẹn gặp lại bạn ở buổi học Tuần 3, nơi chúng ta sẽ học về cách xây dựng niềm tin – \"chữ tín\" trong lãnh đạo. Chúc bạn một ngày đầy chủ động!"}, "video": "1zhcV9hi4TnryuK0cq3iqqRS35PNaS5OF", "infographic": "1p3QGoSD6mZ-XVelyzcco4FoWR4uZLYHC", "quiz": [{"q": "“Tính chủ động” theo Covey thực chất là gì?", "opts": ["Nhanh nhảu, xông xáo", "Khả năng chịu trách nhiệm về phản ứng của mình (Response-ability)", "Luôn làm theo ý mình", "Kiểm soát người khác"], "a": 1}, {"q": "“Vòng tròn Quan tâm” chứa những gì?", "opts": ["Những điều ta có thể kiểm soát", "Những điều ta quan tâm nhưng KHÔNG kiểm soát được", "Chỉ chứa mục tiêu công việc", "Thái độ của chính mình"], "a": 1}, {"q": "Người chủ động tập trung năng lượng vào đâu?", "opts": ["Vòng tròn Quan tâm", "Vòng tròn Ảnh hưởng", "Quá khứ đã qua", "Những thứ ngoài tầm với"], "a": 1}, {"q": "Điều gì xảy ra với Vòng tròn Ảnh hưởng của người chủ động?", "opts": ["Thu hẹp dần", "Biến mất", "Ngày càng mở rộng ra", "Không hề thay đổi"], "a": 2}, {"q": "Câu nào là “ngôn ngữ chủ động”?", "opts": ["“Tôi buộc phải làm vậy”", "“Anh ta làm tôi phát điên”", "“Tôi chọn cách làm khác”", "“Tôi không có lựa chọn nào”"], "a": 2}, {"q": "Giữa “tác nhân” và “phản ứng” có gì?", "opts": ["Không có gì", "Một khoảng trống nơi ta tự do lựa chọn phản ứng", "Một mệnh lệnh bắt buộc", "Một hậu quả cố định"], "a": 1}, {"q": "Trình tự đúng khi sử dụng “khoảng trống tự do” là?", "opts": ["Lựa chọn → Dừng lại → Quan sát", "Dừng lại → Quan sát → Lựa chọn", "Phản ứng ngay tức khắc", "Quan sát → Phản ứng → Dừng lại"], "a": 1}, {"q": "Bài tập “Kiểm toán ngôn ngữ” yêu cầu làm gì?", "opts": ["Im lặng cả ngày", "Sửa câu “Tôi phải…” thành “Tôi chọn…”", "Nói nhiều hơn", "Đổ lỗi cho hoàn cảnh"], "a": 1}, {"q": "Theo bài, “nhận trách nhiệm” KHÁC với điều gì?", "opts": ["Tự dằn vặt, tự trách móc bản thân", "Tỉnh táo nhìn nhận lỗi sai", "Sửa chữa để tốt hơn", "Học hỏi từ thất bại"], "a": 0}, {"q": "“Bạn không phải là sản phẩm của hoàn cảnh, bạn là sản phẩm của…”", "opts": ["May mắn", "Những lựa chọn của mình", "Người khác", "Thời tiết"], "a": 1}]}, {"week": 3, "title": "Xây dựng Chữ tín & Niềm tin", "tagline": "Làm việc với niềm tin là làm việc với tốc độ", "duration": "60 phút", "sections": {"intro": "Nếu tuần 1 chúng ta bàn về tư duy (mô thức), tuần 2 chúng ta bàn về quyền kiểm soát bản thân, thì tuần 3 là thời điểm chúng ta bước ra khỏi \"cái tôi\" để kết nối với người khác. Trong nghệ thuật lãnh đạo theo nguyên tắc, niềm tin không phải là thứ bạn \"xin\" được, mà là thứ bạn \"xây\" lên bằng chính con người thật của mình.\n\nBạn hãy tưởng tượng mỗi mối quan hệ của bạn với người khác đều là một **Tài khoản ngân hàng tình cảm**.\n\n- Khi bạn lịch sự, tử tế, giữ lời hứa, lắng nghe và thấu hiểu, bạn đang **\"Gửi tiền\"** vào tài khoản đó.\n\n- Khi bạn thất hứa, nói xấu sau lưng, xem thường ý kiến người khác, hoặc áp đặt, bạn đang **\"Rút tiền\"** ra.\n\n**Câu hỏi gợi mở:** Bạn đã bao giờ thắc mắc tại sao với một người thân thiết, bạn có thể nói đùa một câu hơi \"gắt\" mà họ vẫn cười, nhưng với một người lạ, cũng câu nói đó lại gây ra tranh cãi nảy lửa? Đó là vì tài khoản của bạn với người thân đã có số dư \"tiền gửi\" rất lớn. Ngược lại, nếu tài khoản cạn kiệt, chỉ một sơ suất nhỏ cũng khiến mối quan hệ đổ vỡ. Lãnh đạo không phải là người ra lệnh, lãnh đạo là người có đủ \"số dư\" niềm tin để người khác tự nguyện đi theo mình.", "core": "Trong tư duy của Stephen R. Covey, niềm tin được xây dựng dựa trên hai trụ cột chính: **Tính cách (Character)** và **Năng lực (Competence)**.\n\n**1. Tính cách (Character) - Nền tảng đạo đức**\n\nTính cách là những gì bạn thể hiện khi không ai nhìn thấy bạn. Nó bao gồm:\n\n- **Tính chính trực (Integrity):** Bạn có nhất quán giữa lời nói và việc làm không? Bạn có trung thực khi đối mặt với lợi ích cá nhân không?\n\n- **Động cơ (Motive):** Tại sao bạn làm việc đó? Vì lợi ích chung hay chỉ vì sự thăng tiến của bản thân?\n\n**2. Năng lực (Competence) - Nền tảng chuyên môn**\n\nTính cách tốt là chưa đủ. Bạn cần có năng lực để thực thi.\n\n- Bạn có hiểu biết về lĩnh vực mình lãnh đạo không?\n\n- Bạn có khả năng giải quyết vấn đề và đưa ra quyết định sáng suốt không?\n\n**Công thức niềm tin:**\n\n**Niềm tin = Tính cách (Chữ tín) x Năng lực (Hiệu quả)**\n\nNếu bạn có tính cách tốt nhưng không làm được việc (thiếu năng lực), người ta sẽ \"thương\" bạn nhưng không \"theo\" bạn. Nếu bạn có năng lực giỏi nhưng tính cách kém (thiếu chính trực), người ta sẽ sợ bạn và tìm cách tránh xa. Chỉ khi có cả hai, bạn mới trở thành nhà lãnh đạo mà mọi người tin tưởng tuyệt đối.", "deep": "**Góc nhìn 1: Niềm tin và Tốc độ (The Speed of Trust)**\n\nNhiều nhà quản lý nghĩ rằng: \"Để xây dựng niềm tin thì cần thời gian, nên tôi cứ kiểm soát chặt chẽ cho chắc ăn\". Đây là một cái bẫy.\n\n- **Môi trường thiếu tin tưởng:** Bạn tốn 80% thời gian để kiểm tra, giám sát, họp hành, chỉnh sửa, làm báo cáo giải trình. Tốc độ làm việc cực thấp, chi phí cực cao.\n\n- **Môi trường có niềm tin cao:** Bạn chỉ cần nói ý tưởng, nhân viên tự hiểu và tự làm. Tốc độ làm việc cực nhanh, chi phí cực thấp.\n\n- *Kết luận:* Niềm tin không phải là chi phí, niềm tin là **khoản đầu tư** có lãi suất cao nhất trong kinh doanh.\n\n**Góc nhìn 2: Sự khác biệt giữa \"Vẻ bề ngoài\" và \"Bản chất\"**\n\nChúng ta hay bị nhầm lẫn giữa *kỹ năng giao tiếp* (cách nói chuyện hay, cách tạo vẻ ngoài chuyên nghiệp) với *chữ tín*.\n\n- Bạn có thể học một khóa đào tạo về \"nghệ thuật lấy lòng người khác\", nhưng đó chỉ là \"đạo đức kỹ năng\". Nó chỉ hiệu quả trong ngắn hạn.\n\n- Covey nhấn mạnh vào \"đạo đức nhân cách\". Đó là việc bạn thực sự quan tâm đến lợi ích của người khác. Khi bạn thực sự quan tâm, người khác sẽ tự cảm nhận được qua ánh mắt, cử chỉ, mà không cần bạn phải \"diễn\".", "apply": "Để xây dựng niềm tin với đội ngũ hoặc người thân, hãy bắt đầu thực hành 6 \"khoản gửi\" này hàng ngày:\n\n- **Thấu hiểu cá nhân:** Đừng coi nhân viên là \"công cụ\". Hãy hỏi thăm sở thích, nguyện vọng, nỗi sợ của họ. Cái mà bạn cho là \"nhỏ\" với bạn, có thể là \"rất lớn\" với họ.\n\n- **Giữ những cam kết nhỏ:** Đừng hứa hẹn những điều vĩ mô. Hãy giữ lời hứa từ những việc nhỏ: trả lời email đúng hạn, đến họp đúng giờ, hoàn thành việc đã hứa.\n\n- **Làm rõ kỳ vọng:** Đa số xung đột xảy ra vì hai bên hiểu khác nhau về \"kỳ vọng\". Hãy ngồi lại và nói: \"Tôi mong đợi điều này ở bạn, bạn mong đợi điều này ở tôi\".\n\n- **Thể hiện tính chính trực:** Làm điều đúng đắn, ngay cả khi không ai biết. Hãy sẵn sàng thừa nhận lỗi lầm của mình thay vì đổ lỗi cho người khác.\n\n- **Thể hiện sự tử tế trong những chi tiết nhỏ:** Một lời cảm ơn, một lời khen chân thành trước mặt tập thể, một sự động viên khi họ thất bại.\n\n- **Xin lỗi chân thành:** Khi bạn rút tiền khỏi tài khoản (làm sai), hãy rút nhanh và gửi lời xin lỗi chân thành. Đừng bào chữa.", "mistakes": "- **Sai lầm 1: Coi niềm tin là thứ \"bất biến\".**\n\nNiềm tin giống như một cái cây. Bạn trồng nó hôm nay không có nghĩa là nó sẽ tự lớn mãi mãi. Nó cần được chăm sóc hàng ngày. Một lần thất hứa có thể phá hủy niềm tin đã gây dựng 10 năm.\n\n- **Sai lầm 2: \"Tiêu xài\" niềm tin vào việc cá nhân.**\n\nĐừng bao giờ sử dụng uy tín của bạn để làm những việc trục lợi cá nhân, đặc biệt là khi bạn đang ở vị trí lãnh đạo. Khi lòng tin bị vấy bẩn, bạn không bao giờ lấy lại được sự tôn trọng nguyên vẹn.\n\n- **Sai lầm 3: Mong đợi người khác tin mình trước.**\n\nLãnh đạo theo nguyên tắc là người **tiên phong**. Bạn phải là người \"gửi tiền\" trước. Đừng đợi họ tin bạn, hãy làm cho họ tin bằng cách hành động đáng tin trước.", "summary": "Trong tuần này, tôi muốn bạn thực hiện thử thách:\n\n- **Nhận diện 1 tài khoản:** Chọn 1 người mà bạn cảm thấy mối quan hệ đang \"căng thẳng\" hoặc chưa đủ tin tưởng.\n\n- **Đánh giá:** Lần cuối bạn \"rút tiền\" khỏi họ là khi nào?\n\n- **Hành động:** Thực hiện ít nhất 3 hành động \"gửi tiền\" (theo 6 cách trên) cho người đó trong tuần này.\n\n- **Quan sát:** Ghi lại phản ứng của họ. Bạn có thấy sự thay đổi không?\n\n**Lời kết:**\n\nNiềm tin là chất keo kết dính tổ chức. Nếu bạn muốn trở thành một nhà lãnh đạo có tầm, hãy bắt đầu bằng việc trở thành một người đáng tin. Khi bạn đáng tin, thế giới sẽ mở ra cho bạn những cánh cửa mà kỹ năng hay tiền bạc không thể mua được.\n\nChúc bạn một tuần xây dựng niềm tin thành công! Hẹn gặp lại bạn vào buổi học tiếp theo."}, "video": "1OUSlxymPaE-Nl-_fWWbQTWLZZFWULm2z", "infographic": "105Ztsq0xbEWQFTN85G3lapo19-0pXS01", "quiz": [{"q": "Trong “Tài khoản ngân hàng tình cảm”, hành động nào là “gửi tiền”?", "opts": ["Thất hứa", "Nói xấu sau lưng", "Giữ lời hứa, lắng nghe, thấu hiểu", "Áp đặt ý kiến"], "a": 2}, {"q": "Công thức niềm tin theo Covey là?", "opts": ["Niềm tin = Tính cách + Thời gian", "Niềm tin = Tính cách (chữ tín) × Năng lực (hiệu quả)", "Niềm tin = Năng lực − Tính cách", "Niềm tin = Kỹ năng giao tiếp"], "a": 1}, {"q": "Người có tính cách tốt nhưng thiếu năng lực thì sao?", "opts": ["Bị mọi người sợ và tránh xa", "Được “thương” nhưng không được “theo”", "Được tin tưởng tuyệt đối", "Bị ghét bỏ"], "a": 1}, {"q": "“Tốc độ của niềm tin” cho thấy điều gì?", "opts": ["Niềm tin là một khoản chi phí", "Môi trường niềm tin cao → tốc độ nhanh, chi phí thấp", "Kiểm soát chặt giúp làm nhanh hơn", "Niềm tin làm chậm công việc"], "a": 1}, {"q": "Đâu KHÔNG nằm trong “6 cách gửi tiền vào tài khoản tình cảm”?", "opts": ["Giữ những cam kết nhỏ", "Làm rõ kỳ vọng", "Trục lợi cá nhân từ uy tín", "Xin lỗi chân thành"], "a": 2}, {"q": "Khi làm sai (rút tiền khỏi tài khoản), nên?", "opts": ["Bào chữa cho mình", "Rút nhanh và gửi lời xin lỗi chân thành", "Đổ lỗi cho người khác", "Im lặng cho qua"], "a": 1}, {"q": "“Tính chính trực” (Integrity) là gì?", "opts": ["Nói hay trước đám đông", "Nhất quán giữa lời nói và việc làm, trung thực kể cả khi đối mặt lợi ích", "Có nhiều mối quan hệ rộng", "Năng lực chuyên môn cao"], "a": 1}, {"q": "Một lần thất hứa có thể…", "opts": ["Không ảnh hưởng gì", "Phá hủy niềm tin gây dựng nhiều năm", "Làm tăng niềm tin", "Chỉ ảnh hưởng đến năng lực"], "a": 1}, {"q": "Lãnh đạo theo nguyên tắc nên là người…", "opts": ["Đợi người khác tin mình trước", "Tiên phong “gửi tiền”/hành động đáng tin trước", "Chỉ dùng kỹ năng giao tiếp", "Kiểm soát chặt cho chắc"], "a": 1}, {"q": "Sai lầm “coi niềm tin là bất biến” được ví như?", "opts": ["Một cái cây cần chăm sóc hằng ngày", "Một viên đá không đổi", "Một bản hợp đồng vĩnh viễn", "Một khẩu hiệu trên tường"], "a": 0}]}, {"week": 4, "title": "Nghệ thuật Giao tiếp thấu hiểu", "tagline": "Thấu hiểu trước, được hiểu sau", "duration": "90 phút", "sections": {"intro": "Nếu như các tuần trước chúng ta tập trung vào việc \"xây dựng\" (tư duy nội tại, tính chủ động, niềm tin), thì tuần này chúng ta sẽ tập trung vào việc \"kết nối\". Stephen R. Covey đã đưa ra một nguyên tắc vàng: *\"Hầu hết mọi người không lắng nghe với ý định thấu hiểu; họ lắng nghe với ý định trả lời.\"* Chúng ta sẽ cùng nhau thay đổi thói quen đó trong buổi học hôm nay.\n\nHãy tưởng tượng một tình huống quen thuộc: Người bạn đời hoặc nhân viên của bạn đến gặp bạn và nói: \"Tôi thật sự cảm thấy bế tắc với dự án này, mọi thứ đều sai hướng!\".\n\nPhản ứng ngay lập tức của bạn thường là gì?\n\n- *\"Em/anh đừng lo, chỉ cần sửa lại khúc này là xong thôi.\"* (Lời khuyên)\n\n- *\"Tại sao em/anh lại làm thế ngay từ đầu?\"* (Phán xét)\n\n- *\"Ngày xưa anh/em làm việc này dễ lắm, cứ làm theo cách của anh/em đi.\"* (Kể lể)\n\nChúng ta nghĩ rằng mình đang \"giúp đỡ\", nhưng thực tế, chúng ta đang **áp đặt** góc nhìn của mình lên họ mà chưa thực sự hiểu họ đang trải qua điều gì. Kết quả là gì? Họ cảm thấy không được lắng nghe, không được tôn trọng, và lần sau họ sẽ chọn im lặng.", "core": "Lắng nghe thấu cảm không chỉ là nghe bằng tai, mà là nghe bằng **mắt** (quan sát ngôn ngữ cơ thể) và **trái tim** (thấu hiểu cảm xúc).\n\n**1. Tại sao \"Lắng nghe thấu cảm\" là chìa khóa?**\n\nGiống như một bác sĩ giỏi, trước khi kê đơn thuốc (đưa ra lời khuyên), bác sĩ phải chẩn đoán đúng bệnh (thấu hiểu vấn đề). Nếu bạn đưa ra lời khuyên mà chưa hiểu vấn đề, bạn chính là một \"bác sĩ tồi\" trong giao tiếp.\n\n**2. Vượt qua 4 xu hướng \"Lắng nghe tự truyện\"**\n\nChúng ta thường mắc kẹt trong 4 kiểu lắng nghe sau đây, tất cả đều tập trung vào **cái tôi của mình**:\n\n- **Đánh giá (Evaluating):** Đồng ý hoặc không đồng ý với những gì người kia nói.\n\n- **Thăm dò (Probing):** Đặt câu hỏi dựa trên khuôn mẫu của mình (\"Tại sao bạn lại nghĩ vậy?\", \"Lúc đó bạn ở đâu?\").\n\n- **Lời khuyên (Advising):** Đưa ra giải pháp dựa trên kinh nghiệm cá nhân (\"Nếu là tôi, tôi sẽ làm thế này...\").\n\n- **Diễn giải (Interpreting):** Cố gắng phân tích động cơ của người khác để giải thích hành vi của họ (\"À, tôi hiểu tại sao bạn làm thế, là do bạn bị áp lực thôi\").\n\n**Lắng nghe thấu cảm là việc gạt bỏ 4 xu hướng này sang một bên để thực sự đặt mình vào vị trí của người nói.**", "deep": "**Góc nhìn 1: Sự an toàn tâm lý**\n\nGiao tiếp thấu cảm tạo ra một \"vùng an toàn\". Khi một người cảm thấy họ được hiểu, họ sẽ không còn \"phòng thủ\". Khi hàng rào phòng thủ hạ xuống, họ sẽ cởi mở hơn, chia sẻ thật lòng hơn, và khả năng giải quyết vấn đề tăng lên gấp bội. Lãnh đạo không phải là người nói hay nhất, mà là người khiến người khác cảm thấy an toàn nhất để nói.\n\n**Góc nhìn 2: Tính hai chiều của giao tiếp**\n\nCovey nói: \"Thấu hiểu trước, được hiểu sau\".\n\n- Nhiều người sợ rằng nếu mình cứ lắng nghe thì mình sẽ mất vị thế, hoặc người kia sẽ \"lấn lướt\".\n\n- Sự thật ngược lại: Khi bạn thực sự hiểu người khác, họ sẽ tự nhiên có xu hướng muốn hiểu ngược lại bạn. Đây là quy luật tâm lý \"có qua có lại\". Khi bạn đã xây dựng đủ \"tín nhiệm\" qua việc lắng nghe, lời nói của bạn sau đó sẽ có trọng lượng hơn rất nhiều.", "apply": "Hãy thực hành quy trình \"Gương soi cảm xúc\" (Mirroring) sau đây trong tuần này:\n\n- **Bước 1: Tạm dừng ý định \"trả lời\".**\n\nKhi ai đó đang nói, hãy tự nhắc nhở: \"Đừng nghĩ câu trả lời, hãy tập trung nghe\".\n\n- **Bước 2: Phản chiếu cảm xúc (không phải lặp lại từ ngữ).**\n\nĐừng nhại lại từng từ. Hãy tóm tắt lại **cảm xúc** hoặc **ý chính** mà họ đang truyền tải.\n\n*Ví dụ:* Thay vì nói \"Tôi hiểu\", hãy nói: \"Có vẻ như bạn đang cảm thấy rất thất vọng vì những nỗ lực của mình không được ghi nhận, đúng không?\".\n\n- **Bước 3: Kiên trì cho đến khi họ cảm thấy \"đủ\".**\n\nĐôi khi người đối diện cần thời gian để trút bỏ hết cảm xúc. Hãy kiên nhẫn. Đừng cắt ngang.\n\n- **Bước 4: Chia sẻ góc nhìn của bạn (Khi đã được cho phép).**\n\nSau khi họ cảm thấy được thấu hiểu, hãy hỏi: \"Tôi có một góc nhìn khác về việc này, bạn có muốn nghe thử không?\". Lúc này, họ sẽ lắng nghe bạn với sự tôn trọng, thay vì sự phản kháng.", "mistakes": "- **Sử dụng kỹ thuật như một \"chiêu trò\":**\n\nNếu bạn chỉ sử dụng các bước trên như một công thức máy móc mà thiếu sự chân thành (tâm ý muốn thấu hiểu thật sự), người đối diện sẽ nhận ra ngay. Họ sẽ cảm thấy như bạn đang \"thao túng\" họ. **Sự chân thành là yếu tố tiên quyết.**\n\n- **Lắng nghe quá nông:**\n\nĐừng chỉ nghe lời nói (văn bản). Hãy chú ý đến giọng điệu, ánh mắt, nét mặt. Đó mới là nơi cảm xúc thật sự nằm ở đó.\n\n- **Vội vàng đưa ra kết luận:**\n\nSai lầm lớn nhất là vội vàng \"chẩn đoán\" khi họ mới nói được 1/3 câu chuyện. Hãy để họ nói hết. Sự tĩnh lặng trong giao tiếp đôi khi giá trị hơn lời nói.", "summary": "Trong tuần này, hãy chọn **3 cuộc hội thoại** quan trọng (với vợ/chồng, con cái, hoặc đồng nghiệp).\n\n- Hãy cam kết **không đưa ra lời khuyên** ngay lập tức.\n\n- Hãy thực hiện **phản chiếu cảm xúc** (Mirroring) ít nhất 3 lần trong mỗi cuộc hội thoại.\n\n- Cuối ngày, ghi lại vào nhật ký: \"Họ phản ứng thế nào khi thấy mình thực sự lắng nghe?\".\n\n**Lời kết:**\n\nLắng nghe thấu cảm là một kỹ năng khó, đòi hỏi sự kiểm soát bản thân rất lớn. Nhưng khi làm được, bạn sẽ sở hữu sức mạnh lãnh đạo to lớn nhất: sức mạnh của sự kết nối. Bạn không chỉ dẫn dắt họ bằng mệnh lệnh, mà bằng sự thấu hiểu.\n\nChúc bạn một tuần kết nối sâu sắc và ý nghĩa! Hẹn gặp lại bạn ở buổi học kế tiếp."}, "video": "1gWQpW_r5OrhQX6reTNkqvTF7qrXeoML4", "infographic": "1WTCnvKZzc6tgq3zRyP9d82eeLAzO46w5", "quiz": [{"q": "Lắng nghe thấu cảm là nghe bằng gì?", "opts": ["Chỉ bằng tai", "Tai, mắt và trái tim", "Chỉ bằng lý trí", "Bằng cách trả lời thật nhanh"], "a": 1}, {"q": "Nguyên tắc vàng của Covey trong giao tiếp?", "opts": ["Được hiểu trước, thấu hiểu sau", "Thấu hiểu trước, được hiểu sau", "Nói nhiều hơn nghe", "Đưa lời khuyên ngay lập tức"], "a": 1}, {"q": "“Bác sĩ tồi” trong giao tiếp là người?", "opts": ["Chẩn đoán kỹ trước khi kê đơn", "Đưa lời khuyên trước khi hiểu vấn đề", "Lắng nghe đến cùng", "Phản chiếu cảm xúc"], "a": 1}, {"q": "Đâu là một trong 4 xu hướng “lắng nghe tự truyện”?", "opts": ["Phản chiếu cảm xúc", "Đưa lời khuyên dựa trên kinh nghiệm cá nhân", "Tạm dừng ý định trả lời", "Kiên nhẫn im lặng"], "a": 1}, {"q": "“Phản chiếu cảm xúc” (Mirroring) nghĩa là?", "opts": ["Lặp lại từng từ một", "Tóm tắt lại cảm xúc / ý chính người nói đang truyền tải", "Đưa ra giải pháp ngay", "Phán xét đúng sai"], "a": 1}, {"q": "Giao tiếp thấu cảm tạo ra điều gì?", "opts": ["Sự phòng thủ", "Một “vùng an toàn” tâm lý", "Sự lấn lướt", "Mâu thuẫn gay gắt"], "a": 1}, {"q": "Khi nào nên chia sẻ góc nhìn của mình?", "opts": ["Ngay từ đầu", "Sau khi người kia cảm thấy đã được thấu hiểu (và được phép)", "Không bao giờ chia sẻ", "Khi họ mới nói được 1/3"], "a": 1}, {"q": "Yếu tố tiên quyết khi áp dụng kỹ thuật lắng nghe?", "opts": ["Tốc độ phản hồi", "Sự chân thành (thật sự muốn thấu hiểu)", "Một kịch bản máy móc", "Giọng nói thật to"], "a": 1}, {"q": "Sai lầm “lắng nghe quá nông” là gì?", "opts": ["Chú ý giọng điệu, ánh mắt", "Chỉ nghe lời nói mà bỏ qua giọng điệu, ánh mắt, nét mặt", "Để người kia nói hết", "Kiên nhẫn chờ đợi"], "a": 1}, {"q": "Khi một người cảm thấy được hiểu, điều gì xảy ra?", "opts": ["Họ phòng thủ hơn", "Hàng rào phòng thủ hạ xuống, họ cởi mở hơn", "Họ im lặng mãi mãi", "Họ tìm cách lấn lướt"], "a": 1}]}, {"week": 5, "title": "Quản lý & Trao quyền", "tagline": "Biến nhân viên thành đối tác", "duration": "90 phút", "sections": {"intro": "Chúng ta đã đi được hơn nửa chặng đường. Tuần này, chúng ta sẽ chuyển từ việc làm chủ bản thân sang việc làm chủ nghệ thuật quản lý đội ngũ. Đây là bước ngoặt để bạn từ một người \"làm việc rất tốt\" trở thành một nhà \"lãnh đạo vĩ đại\".\n\nBạn đã bao giờ rơi vào tình trạng này chưa: Bạn là người giỏi nhất trong team, nên khi giao việc cho nhân viên, bạn lo họ làm hỏng. Thế là bạn đứng kè kè bên cạnh, kiểm tra từng dấu phẩy, chỉnh sửa từng slide, và cuối cùng, bạn lại là người tự tay làm phần lớn công việc.\n\nKết quả là:\n\n- Bạn kiệt sức vì làm mọi thứ.\n\n- Nhân viên chán nản vì thấy mình không được tin tưởng.\n\n- Tổ chức không phát triển được vì mọi quyết định đều phải qua tay bạn.\n\nĐây chính là hệ quả của việc **Quản lý (Management)** mà thiếu đi sự **Trao quyền (Empowerment)**. Hôm nay, chúng ta sẽ học cách \"buông\" đúng chỗ để \"thu\" về hiệu quả vượt bậc.", "core": "**1. Quản lý vs. Lãnh đạo: Sự khác biệt cốt tử**\n\nStephen R. Covey dùng một hình ảnh rất đắt giá:\n\n- **Quản lý:** Là leo lên chiếc thang hiệu quả. Nó tập trung vào năng suất, quy trình, kiểm soát. Câu hỏi là: \"Chúng ta làm điều này như thế nào để nhanh nhất?\".\n\n- **Lãnh đạo:** Là đảm bảo chiếc thang đó dựa vào đúng bức tường. Nó tập trung vào tầm nhìn, giá trị, mục đích. Câu hỏi là: \"Chúng ta đang làm điều này vì cái gì?\".\n\n**Tin xấu:** Nếu bạn chỉ quản lý mà không lãnh đạo, bạn có thể tạo ra một cỗ máy chạy cực nhanh nhưng đi sai hướng.\n\n**Tin tốt:** Bạn hoàn toàn có thể tích hợp cả hai. Chúng ta quản lý *sự vật* (ngân sách, quy trình, máy móc) nhưng chúng ta phải lãnh đạo *con người*.\n\n**2. Thỏa thuận thực hiện công việc (Win-Win Performance Agreement)**\n\nTrao quyền không phải là \"ném\" việc cho nhân viên rồi mặc kệ. Đó là sự vô trách nhiệm. Trao quyền thực sự dựa trên một **Thỏa thuận Win-Win**. Đây là bản giao kèo giúp người nhận quyền tự quản lý chính họ.\n\nMột thỏa thuận Win-Win gồm 5 yếu tố cốt lõi:\n\n- **Kết quả mong đợi (Desired Results):** Chúng ta muốn đạt được cái gì? (Tập trung vào đầu ra, không phải phương pháp).\n\n- **Hướng dẫn (Guidelines):** Những nguyên tắc, ranh giới cần tuân thủ (ví dụ: không được vi phạm đạo đức kinh doanh, ngân sách tối đa).\n\n- **Nguồn lực (Resources):** Nhân viên cần những hỗ trợ gì (con người, tài chính, công nghệ) để hoàn thành?\n\n- **Trách nhiệm (Accountability):** Tiêu chuẩn để đánh giá kết quả là gì? Khi nào thì đánh giá?\n\n- **Hậu quả (Consequences):** Kết quả tốt thì được gì (phần thưởng, sự ghi nhận)? Nếu thất bại thì sao?", "deep": "**Góc nhìn 1: Từ \"Kiểm soát\" đến \"Cam kết\"**\n\n- **Kiểm soát:** Tạo ra sự tuân thủ (compliance). Nhân viên làm vì sợ bị phạt. Họ chỉ làm đủ để không bị khiển trách.\n\n- **Cam kết (Commitment):** Tạo ra sự sáng tạo và cống hiến. Khi nhân viên được trao quyền, họ cảm thấy đây là việc *của họ*. Họ không chỉ làm cho xong, họ làm để *tốt nhất*. Trao quyền chuyển dịch trọng tâm từ \"Ông chủ bảo tôi làm\" sang \"Tôi cam kết thực hiện mục tiêu này\".\n\n**Góc nhìn 2: Trao quyền là \"Giao quyền quyết định\" (Authority)**\n\nNhiều nhà quản lý trao việc nhưng giữ khư khư quyền quyết định. \"Cứ làm đi, rồi báo cáo để anh duyệt\". Đó không phải là trao quyền. Trao quyền thực sự là trao cho họ **quyền quyết định** trong phạm vi \"Hướng dẫn\" đã thống nhất. Nếu họ làm sai, đó là cơ hội để học hỏi, không phải cơ hội để bạn giành lại quyền kiểm soát.", "apply": "Hãy thử áp dụng quy trình này vào một dự án sắp tới của bạn:\n\n- **Bước 1: Ngồi xuống và thiết lập kỳ vọng.** Dành thời gian họp riêng với nhân viên. Đừng chỉ nói \"Làm cái này đi\". Hãy nói: \"Tôi muốn trao cho bạn trách nhiệm hoàn toàn cho dự án X\".\n\n- **Bước 2: Thống nhất 5 yếu tố Win-Win.** Hãy hỏi họ: \"Theo bạn, kết quả cần đạt là gì?\", \"Bạn cần nguồn lực gì từ tôi?\". Hãy để họ là người đề xuất. Khi họ tự đưa ra cam kết, sự trách nhiệm sẽ cao hơn nhiều.\n\n- **Bước 3: Cung cấp nguồn lực và niềm tin.** Sau khi thỏa thuận, hãy lùi lại. Đừng can thiệp vào cách họ làm (trừ khi họ vi phạm các \"Hướng dẫn\" đã thỏa thuận). Hãy đóng vai trò là người hỗ trợ, hỏi: \"Có cách nào tôi có thể giúp bạn làm việc này hiệu quả hơn không?\".\n\n- **Bước 4: Kiểm tra dựa trên kết quả (Accountability).** Chỉ đánh giá dựa trên những gì đã thống nhất ở bước 2. Đừng xét nét quy trình nếu kết quả cuối cùng đạt được xuất sắc.\n\n- **Bước 5: Đánh giá và ghi nhận.** Dù thành công hay thất bại, hãy cùng ngồi lại. Nếu thành công, hãy ăn mừng. Nếu thất bại, hãy phân tích \"Chúng ta có thể làm khác đi như thế nào lần sau?\".", "mistakes": "- **Sai lầm 1: Trao quyền cho người chưa đủ năng lực/đạo đức.**\n\nTrao quyền là một quá trình. Bạn không thể trao quyền cho một người chưa hiểu nguyên tắc và thiếu năng lực. Hãy huấn luyện (coach) họ trước, rồi trao quyền dần dần.\n\n- **Sai lầm 2: Trao quyền xong rồi \"vi quản lý\" (Micromanagement).**\n\nNếu bạn đã trao quyền mà vẫn kiểm tra từng li từng tí, bạn đang gửi một thông điệp: \"Tôi không tin bạn\". Điều này giết chết sự tự tin của nhân viên nhanh hơn bất cứ thứ gì.\n\n- **Sai lầm 3: Không rõ ràng về \"Hậu quả\".**\n\nNhiều người sợ nói về hậu quả vì sợ \"khó nghe\". Nhưng không có hậu quả rõ ràng thì không có sự trách nhiệm. Hãy thảo luận cởi mở về việc \"nếu không đạt kết quả thì sao\" ngay từ đầu, trong không khí xây dựng.", "summary": "Để kết thúc buổi học hôm nay, tôi muốn bạn chọn **1 công việc/dự án** mà bạn đang làm nhưng cảm thấy bạn \"cần phải\" có mặt mới xong.\n\n- Hãy viết ra giấy 5 yếu tố của \"Thỏa thuận thực hiện công việc\" cho dự án đó.\n\n- Sắp xếp một buổi nói chuyện với nhân viên phụ trách.\n\n- Thực hiện trao quyền theo đúng 5 yếu tố đó.\n\n- Ghi chép lại cảm giác của bạn trong tuần sau đó (khi bạn không cần phải nhúng tay vào).\n\n**Lời kết:**\n\nTrao quyền là bài kiểm tra lớn nhất đối với lòng kiêu hãnh của nhà lãnh đạo. Bạn cần phải vượt qua nhu cầu được \"cần đến\" để đạt được nhu cầu \"được phát triển đội ngũ\". Khi bạn trao quyền, bạn không mất đi quyền lực, bạn **nhân rộng** quyền lực của mình lên gấp nhiều lần.\n\nChúc bạn một tuần quản lý nhẹ nhàng nhưng hiệu quả vượt bậc! Hẹn gặp lại bạn ở buổi học Ngày 6."}, "video": "1QN4B7oT9bHOiKSDr7icWXxbl48F27aDU", "infographic": "1k3fjS74SsAUO4nZfSGArrbwHuPFgRV1q", "quiz": [{"q": "Trong hình ảnh “chiếc thang”, QUẢN LÝ là gì?", "opts": ["Đảm bảo thang dựa đúng tường", "Leo lên chiếc thang hiệu quả (năng suất, quy trình)", "Xác định tầm nhìn, giá trị", "Chọn mục đích"], "a": 1}, {"q": "Trong hình ảnh đó, LÃNH ĐẠO là gì?", "opts": ["Leo nhanh nhất có thể", "Đảm bảo chiếc thang dựa vào ĐÚNG bức tường", "Kiểm soát từng bước leo", "Quản lý ngân sách"], "a": 1}, {"q": "“Sếp trực thăng” mô tả sai lầm nào?", "opts": ["Trao quyền hoàn toàn", "Kè kè kiểm soát, tự tay làm phần lớn việc", "Buông bỏ đúng chỗ", "Tin tưởng nhân viên"], "a": 1}, {"q": "Thỏa thuận Win-Win gồm mấy yếu tố cốt lõi?", "opts": ["3", "4", "5", "7"], "a": 2}, {"q": "Đâu KHÔNG phải 1 trong 5 yếu tố Win-Win?", "opts": ["Kết quả mong đợi", "Nguồn lực", "Sự nổi tiếng cá nhân", "Hậu quả"], "a": 2}, {"q": "“Kiểm soát” tạo ra điều gì ở nhân viên?", "opts": ["Cam kết và sáng tạo", "Sự tuân thủ (làm vì sợ bị phạt)", "Cảm giác sở hữu", "Sự cống hiến tối đa"], "a": 1}, {"q": "Trao quyền thực sự bao gồm điều gì?", "opts": ["Giao việc nhưng giữ quyền quyết định", "Trao cả quyền quyết định trong phạm vi “Hướng dẫn” đã thống nhất", "Mặc kệ nhân viên tự bơi", "Kiểm tra từng dấu phẩy"], "a": 1}, {"q": "Ta nên QUẢN LÝ gì và LÃNH ĐẠO gì?", "opts": ["Lãnh đạo sự vật, quản lý con người", "Quản lý sự vật (ngân sách, quy trình), lãnh đạo con người", "Quản lý cả hai", "Lãnh đạo cả hai"], "a": 1}, {"q": "“Trao quyền xong vẫn vi quản lý (micromanage)” gửi thông điệp gì?", "opts": ["“Tôi tin bạn”", "“Tôi không tin bạn”", "“Bạn được tự do”", "“Hãy cứ sáng tạo”"], "a": 1}, {"q": "Khi trao quyền, nhà lãnh đạo…", "opts": ["Mất đi quyền lực", "Nhân rộng quyền lực của mình lên nhiều lần", "Trở nên yếu thế", "Phải làm nhiều việc hơn"], "a": 1}]}, {"week": 6, "title": "Tầm nhìn & Văn hóa Tổ chức", "tagline": "Xây dựng chiếc la bàn đạo đức", "duration": "90 phút", "sections": {"intro": "Chúng ta đã học về cá nhân, về cách làm việc với người khác, và về cách trao quyền. Hôm nay, chúng ta sẽ bước lên một tầm cao mới: Làm thế nào để kết nối những cá nhân riêng lẻ thành một **\"thực thể sống\"** có mục đích, có giá trị và có khả năng tự vận hành bền vững. Đó chính là nghệ thuật xây dựng Văn hóa tổ chức dựa trên Nguyên tắc.\n\nHãy tưởng tượng bạn bước vào hai công ty.\n\n- **Công ty A:** Mọi người nhìn vào bảng lương, chờ đến giờ nghỉ, và làm việc chỉ vì mệnh lệnh. Nếu sếp đi vắng, công việc đình trệ hoặc sai lệch.\n\n- **Công ty B:** Mọi người chủ động hỗ trợ nhau, hiểu rõ mình đang làm gì và tại sao. Dù sếp có mặt hay không, chất lượng vẫn ổn định.\n\nSự khác biệt giữa hai công ty này không nằm ở quy trình, không nằm ở máy móc, mà nằm ở **\"Hệ điều hành ngầm\"** – đó chính là Văn hóa tổ chức. Trong \"Nghệ thuật Lãnh đạo theo Nguyên tắc\", Covey khẳng định: Văn hóa không phải là những tấm poster treo trên tường. Văn hóa là những gì xảy ra khi \"không có ai nhìn thấy\". Hôm nay, chúng ta sẽ học cách thiết kế văn hóa đó.", "core": "**1. \"Hiến pháp\" của tổ chức (Organizational Constitution)**\n\nĐừng nghĩ \"Hiến pháp\" là luật lệ khô khan. Trong tư duy lãnh đạo, Hiến pháp là **bộ khung các nguyên tắc chung** mà mọi thành viên đồng thuận.\n\n- Tại sao cần Hiến pháp? Vì khi tổ chức lớn lên, bạn không thể ra lệnh cho từng người. Bạn cần những nguyên tắc để khi bạn vắng mặt, nhân viên vẫn có thể tự đưa ra quyết định \"đúng đắn\" dựa trên các giá trị chung.\n\n- **Ví dụ:** Nếu Hiến pháp là \"Khách hàng là trọng tâm\", nhân viên sẽ không cần hỏi sếp: \"Tôi có nên hoàn tiền cho khách này không?\". Họ tự biết câu trả lời.\n\n**2. Tầm nhìn (Vision) và Sứ mệnh (Mission)**\n\nĐây là hai khái niệm thường bị hiểu sai thành những lời nói sáo rỗng.\n\n- **Sứ mệnh (Mission):** Tại sao chúng ta tồn tại? (Mục đích của bạn là gì? Bạn mang lại giá trị gì cho thế giới?).\n\n- **Tầm nhìn (Vision):** Chúng ta muốn trở thành ai trong tương lai? (Bức tranh tương lai bạn muốn kiến tạo).\n\n**3. Sự đồng thuận (Alignment)**\n\nMột tổ chức mạnh là một tổ chức mà ở đó: *Mục tiêu cá nhân* của nhân viên trùng khớp với *Mục tiêu của tổ chức*. Nếu bạn bắt nhân viên làm điều họ ghét, bạn sẽ tạo ra sự phản kháng ngầm. Lãnh đạo theo nguyên tắc là người biết cách khơi gợi để nhân viên thấy được ý nghĩa của công việc đối với chính sự phát triển của họ.", "deep": "**Góc nhìn 1: Văn hóa là \"Cái bóng\" của người lãnh đạo**\n\nVăn hóa tổ chức không tự sinh ra. Nó được định hình bởi những gì người lãnh đạo **thực sự coi trọng** (thông qua hành động, không phải lời nói).\n\n- Nếu bạn nói \"Chúng ta coi trọng sự trung thực\" nhưng bạn lại bao che cho người có doanh số cao mà gian lận, thì văn hóa của bạn là **\"Doanh số trên hết\"**, không phải là trung thực.\n\n- Văn hóa chính là tấm gương phản chiếu chính bạn. Bạn muốn văn hóa thế nào, hãy sống đúng như thế đó trước.\n\n**Góc nhìn 2: Tư duy \"Sở hữu\" (Ownership)**\n\nSự khác biệt giữa nhân viên và đối tác chính là cảm giác sở hữu. Một tổ chức có văn hóa mạnh là khi mọi người làm việc với tư thế \"Đây là công ty của tôi\". Để có điều này, bạn không thể áp đặt tầm nhìn. Bạn phải **mời** họ tham gia vào quá trình xây dựng tầm nhìn đó.\n\n**Góc nhìn 3: Nguyên tắc vs. Chính sách**\n\n- **Chính sách:** Thường cứng nhắc, thay đổi theo thời gian.\n\n- **Nguyên tắc:** Bền vững, khách quan.\n\n- Một tổ chức dựa trên nguyên tắc sẽ linh hoạt hơn. Khi gặp tình huống bất ngờ, chính sách có thể bị lỗi thời, nhưng các nguyên tắc (như sự tôn trọng, trách nhiệm) vẫn là kim chỉ nam chính xác.", "apply": "Để bắt đầu hành trình xây dựng tầm nhìn và văn hóa, hãy thực hiện theo quy trình sau:\n\n**Bước 1: Khám phá \"Sứ mệnh chung\" (The Why)**\n\nTổ chức một buổi họp (hoặc thảo luận nhóm) với câu hỏi: \"Nếu công ty chúng ta biến mất vào ngày mai, thế giới/khách hàng sẽ mất đi điều gì?\". Hãy tìm ra giá trị cốt lõi mà mọi người đều cảm thấy tự hào.\n\n**Bước 2: Viết \"Hiến pháp\" nhóm (The Principles)**\n\nĐừng viết dài dòng. Hãy chọn ra 3-5 nguyên tắc mà mọi người cam kết tuân thủ.\n\n- *Ví dụ:*\n\n- Chúng ta nói thẳng, không nói sau lưng.\n\n- Chúng ta chịu trách nhiệm 100% về lỗi của mình.\n\n- Chúng ta ưu tiên sự hợp tác hơn là cạnh tranh nội bộ.\n\n**Bước 3: Điều chỉnh hệ thống (Alignment)**\n\nKiểm tra xem hệ thống hiện tại có hỗ trợ các nguyên tắc đó không?\n\n- Nếu nguyên tắc là \"Hợp tác\", thì việc thưởng cho cá nhân xuất sắc nhất (tạo ra cạnh tranh) có đang mâu thuẫn không? Nếu có, hãy sửa lại hệ thống khen thưởng.\n\n**Bước 4: Sống với tầm nhìn**\n\nTầm nhìn không phải là thứ để đọc vào ngày đầu tháng. Hãy biến nó thành các câu chuyện. Mỗi khi có một quyết định đúng đắn dựa trên giá trị cốt lõi, hãy kể lại nó như một \"câu chuyện truyền thống\" của công ty.", "mistakes": "- **Sai lầm 1: \"Lãnh đạo áp đặt\" (Top-down Vision).**\n\nNếu bạn tự nhốt mình trong phòng kín và viết ra một tầm nhìn thật đẹp, sau đó dán lên tường, nhân viên sẽ coi đó là \"của bạn\", không phải \"của họ\". Tầm nhìn cần sự \"mua vào\" (buy-in) của mọi người.\n\n- **Sai lầm 2: Sự không nhất quán (Hypocrisy).**\n\nKhông gì phá hủy văn hóa nhanh bằng việc lãnh đạo nói một đằng làm một nẻo. Nếu bạn tuyên bố \"Tôn trọng giờ giấc\" nhưng chính bạn luôn đến trễ, bạn đã giết chết văn hóa đó ngay từ giây phút đầu tiên.\n\n- **Sai lầm 3: Quá tập trung vào \"Slogan\" mà quên \"Hành vi\".**\n\nĐừng mất quá nhiều thời gian để chọn từ ngữ cho slogan. Hãy dành thời gian để định nghĩa: \"Hành vi nào thể hiện giá trị này?\". (Ví dụ: Thay vì nói \"Chuyên nghiệp\", hãy nói \"Gửi báo cáo đúng hạn, đúng định dạng\").", "summary": "Chọn một nhóm nhỏ mà bạn đang dẫn dắt (hoặc gia đình bạn).\n\n- Hãy cùng họ ngồi lại, hỏi câu hỏi: \"Giá trị nào là quan trọng nhất đối với chúng ta khi làm việc cùng nhau?\".\n\n- Cùng thống nhất 3 \"Nguyên tắc chung\" (Hiến pháp nhỏ).\n\n- Cam kết: \"Từ tuần sau, nếu ai đó vi phạm nguyên tắc này, chúng ta sẽ nhẹ nhàng nhắc nhở nhau\".\n\n**Lời kết:**\n\nXây dựng văn hóa tổ chức là một công việc đầy kiên nhẫn. Bạn không thể \"mua\" được văn hóa, bạn phải \"trồng\" nó. Hãy bắt đầu từ những hạt giống nhỏ, tưới tắm bằng hành động nhất quán của bạn, và bạn sẽ thấy một cây đại thụ vững chãi hình thành.\n\nChúc bạn xây dựng được một đội ngũ không chỉ làm việc hiệu quả, mà còn làm việc đầy ý nghĩa! Hẹn gặp lại bạn vào buổi học Ngày 7: Cải tiến liên tục."}, "video": "10DT0YhghHq2VMOC2WAvC3SUQB8kUd6KH", "infographic": "1coKxrs7pN0McBviL_IsQq-M-lMhjfIOx", "quiz": [{"q": "Theo Covey, văn hóa tổ chức là gì?", "opts": ["Những tấm poster treo trên tường", "Những gì xảy ra khi “không có ai nhìn thấy”", "Bảng lương của công ty", "Quy trình máy móc"], "a": 1}, {"q": "“Hiến pháp” của tổ chức là?", "opts": ["Luật lệ khô khan để phạt nhân viên", "Bộ khung các nguyên tắc chung được mọi người đồng thuận", "Khẩu hiệu quảng cáo", "Bản mô tả công việc"], "a": 1}, {"q": "“Sứ mệnh” (Mission) trả lời câu hỏi nào?", "opts": ["Ta muốn trở thành ai trong tương lai", "Tại sao chúng ta tồn tại / mang lại giá trị gì", "Lợi nhuận là bao nhiêu", "Ai là người đứng đầu"], "a": 1}, {"q": "“Tầm nhìn” (Vision) là gì?", "opts": ["Lý do ta tồn tại", "Bức tranh tương lai ta muốn kiến tạo / muốn trở thành ai", "Quy trình làm việc", "Bảng lương"], "a": 1}, {"q": "Văn hóa tổ chức được ví là gì?", "opts": ["“Cái bóng” của người lãnh đạo (phản chiếu điều họ thực sự coi trọng)", "Một thứ ngẫu nhiên", "Hoàn toàn do nhân viên tự tạo", "Cố định, không bao giờ đổi"], "a": 0}, {"q": "Khác biệt giữa Nguyên tắc và Chính sách?", "opts": ["Nguyên tắc cứng nhắc, chính sách bền vững", "Chính sách cứng nhắc/dễ lỗi thời; nguyên tắc bền vững/khách quan", "Không có khác biệt", "Cả hai đều lỗi thời như nhau"], "a": 1}, {"q": "Sai lầm “Top-down Vision” là gì?", "opts": ["Mời mọi người cùng xây tầm nhìn", "Tự viết tầm nhìn rồi dán lên tường, không có “buy-in”", "Sống đúng với giá trị", "Kể chuyện truyền cảm hứng"], "a": 1}, {"q": "Điều gì phá hủy văn hóa nhanh nhất?", "opts": ["Sự nhất quán", "Sự không nhất quán / đạo đức giả (nói một đằng làm một nẻo)", "Việc khen thưởng", "Việc lắng nghe"], "a": 1}, {"q": "Bước đầu xây văn hóa (“The Why”) là làm gì?", "opts": ["Chọn một slogan thật đẹp", "Khám phá “Sứ mệnh chung” — nếu công ty biến mất, thế giới mất gì?", "Mua phần mềm quản lý mới", "Thay đổi cấu trúc phòng ban"], "a": 1}, {"q": "Khi định nghĩa giá trị, nên tập trung vào?", "opts": ["Câu chữ của slogan", "Hành vi cụ thể thể hiện giá trị đó", "Việc treo poster", "Khẩu hiệu kêu vang"], "a": 1}]}, {"week": 7, "title": "Cải tiến liên tục (Kaizen)", "tagline": "Mài sắc lưỡi cưa của cuộc đời", "duration": "60 phút", "sections": {"intro": "Nếu như các tuần trước chúng ta đã xây dựng nền móng, kết nối con người và thiết lập văn hóa, thì tuần này chúng ta sẽ nói về cách duy trì sự \"sắc bén\" đó. Bạn có bao giờ cảm thấy mình làm việc chăm chỉ nhưng càng làm càng thấy mệt mỏi, kém hiệu quả? Đó là lúc bạn cần phải dừng lại để \"mài cưa\".\n\nHãy tưởng tượng bạn đi vào rừng và thấy một người tiều phu đang hì hục cưa một cái cây suốt 5 tiếng đồng hồ. Ông ta trông mệt lử, đẫm mồ hôi và cực kỳ thất vọng vì chiếc cưa đã quá cùn.\n\nBạn tiến lại gần và nói: *\"Ông ơi, sao ông không dừng lại 15 phút để mài chiếc cưa này cho sắc? Chắc chắn ông sẽ cưa nhanh hơn nhiều!\"*.\n\nNgười tiều phu gắt gỏng đáp: *\"Tôi đang bận cưa cây đây, làm gì có thời gian mà mài cưa!\"*.\n\n**Câu hỏi gợi mở:** Bạn có đang là người tiều phu đó không?\n\nChúng ta thường biện minh rằng mình quá bận rộn để học tập, quá bận rộn để tập thể dục, quá bận rộn để ngồi tĩnh tâm suy ngẫm về các nguyên tắc. Nhưng thực tế, chính vì không \"mài cưa\" (rèn giũa bản thân và cải tiến hệ thống), chúng ta mới trở nên chậm chạp và kém hiệu quả.", "core": "**1. Rèn giũa bản thân (Thói quen số 7)**\n\nStephen R. Covey nhấn mạnh rằng chúng ta phải tái tạo bản thân qua 4 khía cạnh để duy trì sự cân bằng và sức sống cho một nhà lãnh đạo:\n\n- **Khía cạnh Thể chất (Physical):** Tập thể dục, dinh dưỡng, nghỉ ngơi. Nếu sức khỏe không có, bạn không thể lãnh đạo ai cả.\n\n- **Khía cạnh Tinh thần (Spiritual):** Kết nối với giá trị cốt lõi, thiền định, hòa mình vào thiên nhiên, hoặc đọc các tài liệu về triết lý. Đây là \"la bàn\" giúp bạn không bị lạc lối.\n\n- **Khía cạnh Trí tuệ (Mental):** Đọc sách, viết lách, học kỹ năng mới, lên kế hoạch. Đây là cách bạn mở rộng tầm nhìn.\n\n- **Khía cạnh Xã hội/Cảm xúc (Social/Emotional):** Phục vụ cộng đồng, thấu hiểu người khác, xây dựng lòng tin. Đây là cách bạn duy trì các mối quan hệ bền vững.\n\n**2. Kaizen – Triết lý cải tiến liên tục**\n\nKaizen là một từ tiếng Nhật, có nghĩa là \"thay đổi để tốt hơn\". Trong lãnh đạo theo nguyên tắc, Kaizen không chỉ là cải tiến cá nhân, mà là cải tiến **hệ thống**:\n\n- Bạn không cần phải thay đổi 100% trong một ngày. Bạn chỉ cần cải tiến **1% mỗi ngày**.\n\n- Những thay đổi nhỏ, nhất quán, tích lũy theo thời gian sẽ tạo nên một sự đột phá khổng lồ.", "deep": "**Góc nhìn 1: Vòng xoáy đi lên (The Upward Spiral)**\n\nSự phát triển không bao giờ là đường thẳng. Covey gọi đó là \"Vòng xoáy đi lên\". Mỗi lần chúng ta:\n\n- **Học** (tìm hiểu kiến thức mới).\n\n- **Cam kết** (quyết tâm áp dụng).\n\n- **Hành động** (thực hiện).\n\n...chúng ta sẽ tiến lên một nấc thang mới về nhận thức và hiệu quả. Đừng sợ vấp ngã, mỗi lần vấp ngã và đứng dậy, bạn lại xoay thêm một vòng xoáy đi lên.\n\n**Góc nhìn 2: Tư duy hệ thống (Deming & Covey)**\n\nW. Edwards Deming – \"cha đẻ\" của quản trị chất lượng hiện đại – đã chứng minh rằng: 85% các vấn đề trong tổ chức đến từ **hệ thống**, chỉ 15% đến từ con người.\n\n- Khi bạn muốn cải tiến (Kaizen), đừng vội đổ lỗi cho nhân viên. Hãy hỏi: \"Hệ thống/quy trình nào đang khiến họ làm sai/làm chậm?\".\n\n- Lãnh đạo vĩ đại là người luôn hoài nghi về hệ thống hiện tại và không ngừng đặt câu hỏi: \"Làm thế nào để đơn giản hóa nó? Làm thế nào để loại bỏ lãng phí?\".\n\n**Góc nhìn 3: Sự cân bằng động**\n\nBạn không thể \"mài cưa\" một lần rồi dùng cả đời. Sự tái tạo phải mang tính định kỳ. Đừng coi việc học tập hay tập thể dục là \"việc làm thêm\" (nếu có thời gian). Hãy coi đó là \"khoản đầu tư bắt buộc\" vào tài sản quý giá nhất của bạn: **Chính bạn**.", "apply": "Hãy bắt đầu tuần này bằng cách thiết lập hệ thống \"Mài cưa\" như sau:\n\n**1. Lập lịch \"Mài cưa\" hàng tuần (Weekly Renewal):**\n\n- Dành ra 1 giờ mỗi tuần (ví dụ: sáng Chủ Nhật) để đánh giá lại 4 khía cạnh (Thân - Tâm - Trí - Xã hội).\n\n- Viết ra 1 hành động nhỏ cho mỗi khía cạnh trong tuần tới. (Ví dụ: Trí tuệ - đọc 10 trang sách/ngày; Thể chất - đi bộ 30 phút).\n\n**2. Thực hành PDCA cho mọi vấn đề:**\n\nBất cứ khi nào bạn gặp một vấn đề lặp đi lặp lại trong công việc, hãy áp dụng chu trình:\n\n- **Plan (Lập kế hoạch):** Xác định nguyên nhân gốc rễ và giải pháp thử nghiệm.\n\n- **Do (Thực hiện):** Áp dụng thay đổi nhỏ.\n\n- **Check (Kiểm tra):** Kết quả có tốt hơn không?\n\n- **Act (Hành động chuẩn hóa):** Nếu tốt, hãy biến nó thành quy trình chuẩn.\n\n**3. Kiểm tra hệ thống (System Audit):**\n\nHãy nhìn vào quy trình làm việc của đội ngũ bạn. Hãy tự hỏi 3 câu:\n\n- Bước nào đang gây lãng phí thời gian nhất?\n\n- Thông tin nào đang bị tắc nghẽn?\n\n- Chúng ta có thể loại bỏ bước nào mà không ảnh hưởng đến kết quả không?", "mistakes": "- **Sai lầm 1: Tư duy \"Tất cả hoặc không có gì\".**\n\nVì không có thời gian tập gym 1 tiếng, nên bạn bỏ tập luôn. **Sai lầm!** Nếu không có 1 tiếng, hãy tập 10 phút. Nếu không đọc được 1 cuốn sách, hãy đọc 1 trang. Sự nhất quán quan trọng hơn cường độ.\n\n- **Sai lầm 2: Chỉ cải tiến bề nổi.**\n\nNhiều người \"làm màu\" bằng cách thay đổi phần mềm quản lý, thay đổi cấu trúc phòng ban mà không thay đổi **nguyên tắc** bên dưới. Cải tiến thực sự phải xuất phát từ tư duy (Mô thức) trước khi cải tiến công cụ.\n\n- **Sai lầm 3: Quên \"phục hồi\" (Recovery).**\n\nLãnh đạo thường bị áp lực phải luôn mạnh mẽ. Nhưng ngay cả các vận động viên Olympic cũng phải có ngày nghỉ. Nếu bạn làm việc kiệt sức (burnout), bạn sẽ không thể dẫn dắt ai cả. Hãy tôn trọng nhu cầu nghỉ ngơi của bản thân và đội ngũ.", "summary": "Để kết thúc buổi học hôm nay, hãy làm 2 việc:\n\n- **Cá nhân:** Chọn 1 trong 4 khía cạnh (Thân, Tâm, Trí, Xã hội) mà bạn cảm thấy đang \"cùn\" nhất. Viết ra 1 thói quen nhỏ bạn sẽ thực hiện đều đặn trong 7 ngày tới.\n\n- **Tổ chức:** Tìm ra 1 \"nút thắt\" (quy trình rườm rà) trong công việc của bạn. Hãy lên kế hoạch thực hiện 1 thay đổi nhỏ (Kaizen) để tháo gỡ nó.\n\n**Lời kết:**\n\n\"Mài cưa\" không phải là một sự lựa chọn, đó là một trách nhiệm. Bạn không chỉ có trách nhiệm với thành công của chính mình, mà còn với sức khỏe và năng lượng của tổ chức bạn dẫn dắt. Khi bạn sắc bén hơn, mọi thứ xung quanh bạn sẽ được giải quyết dễ dàng hơn.\n\nChúc bạn có một tuần cải tiến đầy hứng khởi! Hẹn gặp lại bạn ở buổi học cuối cùng - Ngày 8: Tổng kết & Tích hợp."}, "video": "1mvXR5H-200W2RlLGhP7koLUl7a1J-YQC", "infographic": "17EcNTrwx0mcpq2PciRWNqn6n__0bMULQ", "quiz": [{"q": "“Nghịch lý người tiều phu” minh họa điều gì?", "opts": ["Nên cưa liên tục không nghỉ", "Cần dừng lại để “mài cưa” (rèn giũa) dù đang rất bận", "Không cần dụng cụ sắc bén", "Làm việc chăm chỉ luôn hiệu quả"], "a": 1}, {"q": "Rèn giũa bản thân (Thói quen 7) gồm mấy khía cạnh?", "opts": ["2", "3", "4 (Thân – Tâm – Trí – Xã hội)", "5"], "a": 2}, {"q": "“Kaizen” nghĩa là gì?", "opts": ["Thay đổi 100% trong một ngày", "“Thay đổi để tốt hơn” — cải tiến 1% mỗi ngày", "Giữ nguyên hiện trạng", "Làm màu ở bề nổi"], "a": 1}, {"q": "Theo Deming, bao nhiêu % vấn đề tổ chức đến từ HỆ THỐNG?", "opts": ["15%", "50%", "85%", "100%"], "a": 2}, {"q": "Chu trình PDCA gồm?", "opts": ["Plan – Do – Check – Act", "Plan – Decide – Close – Act", "Pause – Do – Choose – Act", "Plan – Do – Cut – Act"], "a": 0}, {"q": "“Vòng xoáy đi lên” (Upward Spiral) gồm trình tự?", "opts": ["Hành động – Học – Cam kết", "Học – Cam kết – Hành động", "Cam kết – Hành động – Học", "Học – Hành động – Quên"], "a": 1}, {"q": "Sai lầm “Tất cả hoặc không có gì” là?", "opts": ["Tập 10 phút khi không đủ 1 tiếng", "Bỏ tập luôn vì không đủ 1 tiếng", "Đọc 1 trang mỗi ngày", "Giữ sự nhất quán đều đặn"], "a": 1}, {"q": "Khi muốn cải tiến, KHÔNG nên làm gì đầu tiên?", "opts": ["Hỏi quy trình nào gây sai/chậm", "Vội đổ lỗi cho nhân viên", "Tìm cách đơn giản hóa hệ thống", "Loại bỏ lãng phí"], "a": 1}, {"q": "Khía cạnh “Tinh thần” (Spiritual) được ví là gì?", "opts": ["Cơ bắp", "“La bàn” giúp ta không bị lạc lối", "Trí tuệ", "Mạng xã hội"], "a": 1}, {"q": "Vì sao cần “phục hồi” (Recovery)?", "opts": ["Vì lãnh đạo phải luôn mạnh mẽ không nghỉ", "Vì burnout khiến bạn không thể dẫn dắt ai", "Vì nghỉ ngơi là lười biếng", "Vì điều đó không quan trọng"], "a": 1}]}, {"week": 8, "title": "Tổng kết & Tích hợp", "tagline": "Từ thành công đến sự vĩ đại", "duration": "90 phút", "sections": {"intro": "Chúc mừng bạn đã đi trọn vẹn hành trình 8 tuần! Hôm nay không phải là buổi kết thúc, mà là cột mốc bạn bắt đầu thực sự \"sống\" với những nguyên tắc này. Chúng ta đã học về tư duy, về làm chủ bản thân, xây dựng niềm tin, lắng nghe, trao quyền, văn hóa và cải tiến. Hôm nay, chúng ta sẽ \"kết nối các dấu chấm\" (connecting the dots) để biến tất cả những kiến thức rời rạc thành một **Lối sống lãnh đạo bền vững**.\n\nTrong suốt 7 tuần qua, tôi đã nhắc đi nhắc lại với bạn về việc tập trung vào \"Vòng tròn ảnh hưởng\" và các \"nguyên tắc\". Tại sao vậy?\n\nHãy tưởng tượng cuộc đời bạn có hai công cụ:\n\n- **Chiếc đồng hồ:** Đại diện cho quản lý, lịch trình, công việc, sự hiệu quả, thời gian.\n\n- **Chiếc la bàn:** Đại diện cho tầm nhìn, giá trị, ý nghĩa, nguyên tắc, hướng đi.\n\nHầu hết mọi người dành cả đời để nhìn vào chiếc đồng hồ (chạy đua cho nhanh, cho kịp, cho xong việc) mà quên mất nhìn vào chiếc la bàn. Kết quả là họ rất bận rộn, rất hiệu quả, nhưng khi về già mới nhận ra mình đã đi sai hướng. Lãnh đạo theo nguyên tắc là nghệ thuật **cân bằng chiếc đồng hồ bằng sự dẫn dắt của chiếc la bàn**. Hôm nay, chúng ta sẽ đặt chiếc la bàn vào tay bạn một cách vững chắc nhất.", "core": "Tích hợp không phải là ghi nhớ kiến thức, tích hợp là **trở thành** (Being). Covey từng nói: *\"Chúng ta là những gì chúng ta liên tục làm. Vì vậy, sự xuất sắc không phải là một hành động, mà là một thói quen.\"*\n\n**1. Sự chuyển dịch từ \"Success\" (Thành công) đến \"Significance\" (Ý nghĩa)**\n\n- **Thành công (Success):** Thường được đo bằng những gì bạn có (tiền bạc, vị trí, quyền lực). Đây là thước đo của thế giới bên ngoài.\n\n- **Ý nghĩa (Significance):** Được đo bằng những gì bạn để lại (sự đóng góp, ảnh hưởng tích cực đến người khác, di sản). Đây là thước đo của nguyên tắc.\n\n- Một nhà lãnh đạo theo nguyên tắc không dừng lại ở việc leo lên đỉnh cao của sự nghiệp, họ quan tâm đến việc họ có giúp những người đi cùng mình leo lên đỉnh cao đó không.\n\n**2. Nguyên tắc là Hằng số (The Constant)**\n\nThế giới xung quanh bạn (công nghệ, thị trường, nhân sự) thay đổi từng ngày. Nếu bạn dựa vào kinh nghiệm cũ, bạn sẽ thất bại. Nhưng nếu bạn dựa vào các nguyên tắc (sự chính trực, công bằng, lòng tin, tinh thần phục vụ), bạn sẽ luôn có câu trả lời đúng. **Nguyên tắc là điểm tựa duy nhất không bao giờ thay đổi.**", "deep": "**Góc nhìn 1: \"Sự khiêm tốn\" là cái rễ của mọi nguyên tắc**\n\nTại sao cần khiêm tốn? Vì nếu bạn nghĩ mình đã biết hết, bạn sẽ ngừng học. Nếu bạn nghĩ mình luôn đúng, bạn sẽ không thể lắng nghe. Một nhà lãnh đạo theo nguyên tắc vĩ đại nhất luôn là người giữ tâm thế \"người học trọn đời\". Hãy luôn tự hỏi: *\"Mình có thể học được gì từ tình huống này?\"*.\n\n**Góc nhìn 2: Khoảng cách giữa \"biết\" và \"làm\" (The Execution Gap)**\n\nNhiều người học xong khóa học, thấy rất hay, nhưng tuần sau lại quay về thói cũ. Tại sao? Vì họ coi đây là \"kiến thức\" thay vì \"đạo đức nhân cách\".\n\n- Khi bạn coi đây là kiến thức, bạn sẽ \"cố gắng\" áp dụng.\n\n- Khi bạn coi đây là đạo đức, nó sẽ trở thành \"bản năng\".\n\n- Để tích hợp, bạn phải biến các nguyên tắc này thành một phần của danh tính (Identity): \"Tôi là người như thế nào?\" thay vì \"Tôi cần phải làm gì?\".", "apply": "Để đảm bảo sau buổi học này, bạn không để những kiến thức này \"rơi rụng\", hãy thực hiện lộ trình **\"90 ngày thay đổi\"**:\n\n**Bước 1: Soạn thảo \"Bản tuyên ngôn sứ mệnh cá nhân\" (Sửa đổi)**\n\nDựa trên những gì đã học 8 tuần qua, hãy viết lại:\n\n- Mục đích sống của tôi là gì?\n\n- Những nguyên tắc nào tôi cam kết tuân thủ dù bất cứ giá nào?\n\n- Tôi muốn được nhớ đến như thế nào?\n\n**Bước 2: Hệ thống phản tư hàng ngày (Daily Reflection)**\n\nMỗi tối trước khi ngủ, dành 5 phút trả lời 3 câu hỏi:\n\n- Hôm nay mình đã sống đúng với nguyên tắc nào?\n\n- Mình đã vi phạm nguyên tắc nào (và mình sẽ sửa nó thế nào vào ngày mai)?\n\n- Mình đã \"gửi tiền\" vào tài khoản tình cảm của ai hôm nay?\n\n**Bước 3: Tìm kiếm \"Người đồng hành\" (Accountability Partner)**\n\nTìm một người cũng đang muốn phát triển bản thân. Hãy chia sẻ với họ về kế hoạch thay đổi của bạn. Hãy cho phép họ \"chất vấn\" bạn hàng tuần. Bạn sẽ tiến bộ nhanh gấp 3 lần khi có người giám sát.\n\n**Bước 4: Thực hiện dự án \"Phụng sự\"**\n\nLãnh đạo nguyên tắc là lãnh đạo bằng sự phục vụ. Hãy chọn 1 người hoặc 1 tổ chức mà bạn có thể giúp đỡ mà không vụ lợi. Đây là bài kiểm tra tốt nhất cho \"đạo đức nhân cách\" của bạn.", "mistakes": "- **Sai lầm 1: Chủ nghĩa hoàn hảo (Perfectionism).**\n\nĐừng cố gắng trở thành một vị thánh. Bạn sẽ thất bại. Hãy chấp nhận rằng mình sẽ có những ngày \"thụ động\", có những lúc \"nóng giận\". Quan trọng là **tốc độ phục hồi**. Hãy tha thứ cho bản thân và quay lại với nguyên tắc nhanh nhất có thể.\n\n- **Sai lầm 2: Ép buộc người khác thay đổi.**\n\nBạn đã thay đổi, nhưng vợ/chồng hoặc nhân viên của bạn thì chưa. Đừng ép họ. Hãy là tấm gương. Khi họ thấy bạn thay đổi theo hướng tích cực, bền vững, họ sẽ tự khắc muốn thay đổi theo. **Ảnh hưởng mạnh hơn mệnh lệnh.**\n\n- **Sai lầm 3: Coi lãnh đạo là \"Vị trí\" thay vì \"Hành động\".**\n\nBạn không cần chức danh để trở thành nhà lãnh đạo. Bạn là lãnh đạo ngay khi bạn làm chủ bản thân, ngay khi bạn lắng nghe người khác, và ngay khi bạn đưa ra quyết định dựa trên nguyên tắc.", "summary": "Bạn thân mến,\n\nTám tuần vừa qua chỉ là những nét phác thảo. Cuộc đời bạn mới là bức tranh thực sự. Nguyên tắc giống như định luật vạn vật hấp dẫn: bạn có thể tin hoặc không tin, bạn có thể phớt lờ nó, nhưng nó vẫn luôn hoạt động.\n\nNếu bạn sống thuận theo nguyên tắc, cuộc đời bạn sẽ là một đường thẳng đi lên vững chãi. Nếu bạn sống ngược lại, bạn sẽ luôn phải đối mặt với những \"cú tát\" của thực tại. Tôi tin rằng với những gì bạn đã học và cam kết, bạn đã chọn con đường của sự vĩ đại.\n\nHãy giữ chiếc la bàn của bạn thật chắc. Chúc bạn một cuộc đời lãnh đạo đầy ý nghĩa, hạnh phúc và có tầm ảnh hưởng sâu sắc.\n\n**Cảm ơn bạn đã đồng hành cùng tôi trong suốt khóa học này!**"}, "video": "1RpYl5jXtcNPDR04XTt5qdGPL6xqjNFMb", "infographic": "1KKRtp6ZApRR8dxYfJlYljUzRNl5rTcg-", "quiz": [{"q": "“Chiếc đồng hồ” và “chiếc la bàn” đại diện cho?", "opts": ["Đồng hồ = giá trị; la bàn = lịch trình", "Đồng hồ = quản lý/lịch trình; la bàn = tầm nhìn/giá trị/nguyên tắc", "Cả hai như nhau", "Không liên quan đến lãnh đạo"], "a": 1}, {"q": "“Tích hợp” theo Covey thực chất là gì?", "opts": ["Ghi nhớ kiến thức", "“Trở thành” (Being) — biến nguyên tắc thành danh tính", "Học thuộc lòng", "Áp dụng máy móc"], "a": 1}, {"q": "Khác biệt giữa “Thành công” và “Ý nghĩa”?", "opts": ["Thành công = di sản để lại", "Ý nghĩa = những gì bạn để lại/đóng góp; Thành công = những gì bạn có", "Hai khái niệm giống nhau", "Ý nghĩa chỉ là tiền bạc"], "a": 1}, {"q": "“Điểm tựa duy nhất không bao giờ thay đổi” là?", "opts": ["Công nghệ", "Thị trường", "Các nguyên tắc", "Kinh nghiệm cũ"], "a": 2}, {"q": "“Cái rễ của mọi nguyên tắc” là gì?", "opts": ["Sự kiêu hãnh", "Sự khiêm tốn (tâm thế người học trọn đời)", "Tham vọng", "Quyền lực"], "a": 1}, {"q": "“Khoảng cách giữa biết và làm” (Execution Gap) do đâu?", "opts": ["Coi đây là đạo đức nhân cách", "Coi đây là “kiến thức” thay vì “đạo đức nhân cách”/danh tính", "Thực hành quá nhiều", "Quá khiêm tốn"], "a": 1}, {"q": "Lộ trình duy trì sau khóa học được gọi là?", "opts": ["“30 ngày”", "“90 ngày thay đổi”", "“1 ngày”", "“1 năm cố định”"], "a": 1}, {"q": "Hệ thống “phản tư hàng ngày” gợi ý dành bao lâu mỗi tối?", "opts": ["5 phút trả lời 3 câu hỏi", "60 phút viết báo cáo", "1 phút lướt điện thoại", "Không cần làm gì"], "a": 0}, {"q": "Với sai lầm “chủ nghĩa hoàn hảo”, điều quan trọng là?", "opts": ["Không bao giờ được sai", "Tốc độ phục hồi (tha thứ bản thân, quay lại nguyên tắc nhanh)", "Phải trở thành vị thánh", "Ép mình hoàn hảo tuyệt đối"], "a": 1}, {"q": "“Bạn không cần chức danh để trở thành nhà lãnh đạo” nghĩa là?", "opts": ["Lãnh đạo là một vị trí", "Lãnh đạo là hành động (làm chủ bản thân, lắng nghe, quyết định theo nguyên tắc)", "Chỉ sếp mới là lãnh đạo", "Cần thăng chức trước đã"], "a": 1}]}];
const SALE_DECK = [{"cat": "Nguyên tắc 1", "front": "Nguyên tắc Có qua có lại", "back": "[Khung mẫu] Bổ sung nội dung chi tiết về đòn tâm lý “Reciprocity”: vì sao cho đi trước tạo ra cảm giác mắc nợ và thúc đẩy khách hàng đáp lại."}, {"cat": "Nguyên tắc 2", "front": "Cam kết & Nhất quán", "back": "[Khung mẫu] Bổ sung nội dung: con người có xu hướng hành động nhất quán với cam kết trước đó — cách dẫn dắt khách hàng tự cam kết từng bước nhỏ."}, {"cat": "Nguyên tắc 3", "front": "Bằng chứng xã hội", "back": "[Khung mẫu] Bổ sung nội dung: khách hàng nhìn vào hành vi của số đông để ra quyết định — cách dùng review, con số, người nổi tiếng."}, {"cat": "Nguyên tắc 4", "front": "Thiện cảm", "back": "[Khung mẫu] Bổ sung nội dung: ta dễ đồng ý với người mình quý mến — sự tương đồng, lời khen, hợp tác."}, {"cat": "Nguyên tắc 5", "front": "Uy quyền / Chuyên gia", "back": "[Khung mẫu] Bổ sung nội dung: con người tin tưởng người có chuyên môn/uy tín — cách thể hiện sự am hiểu một cách chân thực."}, {"cat": "Nguyên tắc 6", "front": "Khan hiếm", "back": "[Khung mẫu] Bổ sung nội dung: thứ càng hiếm/giới hạn càng được khao khát — số lượng có hạn, ưu đãi theo thời gian."}, {"cat": "Kỹ thuật telesale", "front": "Mở đầu cuộc gọi trong 15 giây", "back": "[Khung mẫu] Bổ sung kịch bản mở đầu thu hút, tạo lý do để khách hàng tiếp tục lắng nghe."}, {"cat": "Kỹ thuật telesale", "front": "Xử lý từ chối", "back": "[Khung mẫu] Bổ sung quy trình lắng nghe — đồng cảm — làm rõ — giải quyết phản đối phổ biến."}];
const CERT_INFO = {"director": "Hoàng Thị Ngọc Anh", "role": "Giám đốc Trung tâm Telesale Uni"};


/* ============================ THEME ============================ */
const C = {
  navy: "#161d35",
  navy2: "#1d2742",
  navy3: "#26314f",
  panel: "#202b49",
  line: "rgba(255,255,255,.10)",
  orange: "#ff6b35",
  orange2: "#ff8a4c",
  gold: "#f2b441",
  text: "#eef1fb",
  sub: "#9aa6c7",
  green: "#36c08a",
  red: "#ef5d6b",
};
const SECTION_META = [
  { key: "intro", label: "Mở đầu", tag: "Câu chuyện dẫn nhập", icon: "✦" },
  { key: "core", label: "I. Kiến thức cốt lõi", tag: "Nền tảng", icon: "I" },
  { key: "deep", label: "II. Phân tích sâu", tag: "Góc nhìn đa chiều", icon: "II" },
  { key: "apply", label: "III. Áp dụng thực tế", tag: "Hành động", icon: "III" },
  { key: "mistakes", label: "IV. Lưu ý — Sai lầm cần tránh", tag: "Cảnh báo", icon: "IV" },
  { key: "summary", label: "Tổng kết", tag: "Video • Infographic", icon: "★" },
];

/* ====================== STORAGE HELPERS ======================= */
async function sget(key, shared = false) {
  try { const r = await window.storage.get(key, shared); return r ? JSON.parse(r.value) : null; }
  catch { return null; }
}
async function sset(key, val, shared = false) {
  try { await window.storage.set(key, JSON.stringify(val), shared); } catch (e) { console.error(e); }
}
async function slist(prefix, shared = false) {
  try { const r = await window.storage.list(prefix, shared); return r ? r.keys : []; }
  catch { return []; }
}
async function sdel(key, shared = false) {
  try { await window.storage.delete(key, shared); } catch (e) {}
}

const SEED_WHITELIST = [
  { email: "ngocanh@uniclass.edu.vn", name: "Hoàng Thị Ngọc Anh", role: "manager", admin: true },
  { email: "nhuhoa@uniclass.edu.vn", name: "Như Hoa", role: "manager", admin: false },
  { email: "sale01@uniclass.edu.vn", name: "Nhân viên Sale 01", role: "sale", admin: false },
];

/* ====================== MARKDOWN RENDER ======================= */
function Inline({ s }) {
  const out = []; const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0, m, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<strong key={k++} style={{ color: "#fff" }}>{t.slice(2, -2)}</strong>);
    else out.push(<em key={k++} style={{ color: C.gold }}>{t.slice(1, -1)}</em>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}
function Markdown({ md }) {
  const lines = (md || "").split("\n");
  const blocks = []; let i = 0;
  const isBoldHead = (l) => l.startsWith("**") && l.endsWith("**") && !l.slice(2, -2).includes("**");
  while (i < lines.length) {
    let l = lines[i].trim();
    if (l === "") { i++; continue; }
    if (l.startsWith("- ")) {
      const items = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) { items.push(lines[i].trim().slice(2)); i++; }
      blocks.push(
        <ul key={blocks.length} style={{ margin: "10px 0", paddingLeft: 0, listStyle: "none" }}>
          {items.map((it, x) => (
            <li key={x} style={{ position: "relative", padding: "7px 0 7px 26px", color: C.text, lineHeight: 1.65 }}>
              <span style={{ position: "absolute", left: 4, top: 12, width: 8, height: 8, borderRadius: 2, background: C.orange, transform: "rotate(45deg)" }} />
              <Inline s={it} />
            </li>
          ))}
        </ul>); continue;
    }
    if (isBoldHead(l)) {
      blocks.push(<h4 key={blocks.length} style={{ margin: "20px 0 6px", color: C.orange2, fontSize: 16, fontWeight: 800, letterSpacing: .2 }}>{l.slice(2, -2)}</h4>); i++; continue;
    }
    if (l.startsWith("*") && l.endsWith("*")) {
      blocks.push(<p key={blocks.length} style={{ margin: "10px 0", padding: "12px 16px", borderLeft: `3px solid ${C.gold}`, background: "rgba(242,180,65,.08)", borderRadius: "0 8px 8px 0", color: C.text, fontStyle: "italic" }}><Inline s={l.slice(1, -1)} /></p>); i++; continue;
    }
    blocks.push(<p key={blocks.length} style={{ margin: "10px 0", color: C.text, lineHeight: 1.75 }}><Inline s={l} /></p>); i++;
  }
  return <div>{blocks}</div>;
}

/* ============================ APP ============================= */
export default function App() {
  const [view, setView] = useState("boot");        // boot|login|role|home|sale|lesson|quiz|result|cert|admin
  const [user, setUser] = useState(null);          // {email,name,admin}
  const [progress, setProgress] = useState(null);  // {role,completed:[],scores:{},certIssued,certDate}
  const [whitelist, setWhitelist] = useState([]);
  const [activeWeek, setActiveWeek] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [quizState, setQuizState] = useState(null);
  const [loginErr, setLoginErr] = useState("");

  /* boot */
  useEffect(() => { (async () => {
    let wl = await sget("whitelist", true);
    if (!wl) { wl = SEED_WHITELIST; await sset("whitelist", wl, true); }
    setWhitelist(wl);
    const sess = await sget("session", false);
    if (sess && wl.find(w => w.email.toLowerCase() === sess.email.toLowerCase())) {
      const w = wl.find(x => x.email.toLowerCase() === sess.email.toLowerCase());
      const u = { email: w.email, name: sess.name || w.name, admin: !!w.admin };
      setUser(u);
      const pr = await loadProgress(u.email);
      setProgress(pr);
      setView(pr.role ? "home" : (w.admin ? "home" : "role"));
    } else setView("login");
  })(); }, []);

  async function loadProgress(email) {
    const pr = await sget("progress::" + email.toLowerCase(), true);
    return pr || { role: null, completed: [], scores: {}, certIssued: false, certDate: null };
  }
  async function saveProgress(email, pr) { await sset("progress::" + email.toLowerCase(), pr, true); setProgress({ ...pr }); }

  async function doLogin(email, name) {
    setLoginErr("");
    const e = email.trim().toLowerCase();
    const w = whitelist.find(x => x.email.toLowerCase() === e);
    if (!w) { setLoginErr("Email này chưa nằm trong danh sách được cấp quyền truy cập. Vui lòng liên hệ Admin."); return; }
    const u = { email: w.email, name: (name && name.trim()) || w.name, admin: !!w.admin };
    setUser(u);
    await sset("session", { email: u.email, name: u.name }, false); // remember me
    const pr = await loadProgress(u.email);
    setProgress(pr);
    setView(pr.role ? "home" : (w.admin ? "home" : "role"));
  }
  async function logout() { await sdel("session", false); setUser(null); setProgress(null); setView("login"); }

  async function chooseRole(role) { const pr = { ...progress, role }; await saveProgress(user.email, pr); setView(role === "sale" ? "sale" : "home"); }

  function openLesson(wi) { setActiveWeek(wi); setActiveSection(0); setView("lesson"); }
  function startQuiz() { setQuizState({ answers: Array(LESSONS[activeWeek].quiz.length).fill(-1) }); setView("quiz"); }

  async function submitQuiz() {
    const q = LESSONS[activeWeek].quiz;
    let score = 0; q.forEach((it, i) => { if (quizState.answers[i] === it.a) score++; });
    const pass = score >= 8;
    const pr = { ...progress, scores: { ...progress.scores, [activeWeek]: score } };
    if (pass && !pr.completed.includes(activeWeek)) pr.completed = [...pr.completed, activeWeek];
    const allDone = LESSONS.every((_, i) => pr.completed.includes(i));
    if (allDone && !pr.certIssued) { pr.certIssued = true; pr.certDate = new Date().toISOString(); }
    await saveProgress(user.email, pr);
    setQuizState({ ...quizState, score, pass, allDone });
    setView("result");
  }

  if (view === "boot") return <Boot />;

  return (
    <div style={{ fontFamily: "'Be Vietnam Pro', system-ui, sans-serif", background: `radial-gradient(1200px 600px at 80% -10%, #2a3760 0%, ${C.navy} 55%)`, minHeight: 600, color: C.text }}>
      <StyleTag />
      {view === "login" && <Login onLogin={doLogin} err={loginErr} seeds={SEED_WHITELIST} />}
      {view === "role" && <RoleSelect onPick={chooseRole} name={user?.name} />}
      {view === "sale" && <SaleTrack user={user} onBack={() => setView("home")} switchRole={() => setView("role")} />}
      {view === "home" && <Home user={user} progress={progress} onOpen={openLesson} onLogout={logout}
        toSale={() => setView("sale")} toAdmin={() => setView("admin")} switchRole={() => setView("role")}
        toCert={() => setView("cert")} />}
      {view === "lesson" && <Lesson wi={activeWeek} si={activeSection} setSi={setActiveSection}
        onBack={() => setView("home")} onQuiz={startQuiz} progress={progress} />}
      {view === "quiz" && <Quiz wi={activeWeek} qs={quizState} setQs={setQuizState} onSubmit={submitQuiz} onBack={() => setView("lesson")} />}
      {view === "result" && <Result wi={activeWeek} qs={quizState} onRetry={startQuiz}
        onReview={() => { setActiveSection(1); setView("lesson"); }} onHome={() => setView("home")}
        onCert={() => setView("cert")} />}
      {view === "cert" && <Certificate user={user} progress={progress} onHome={() => setView("home")} />}
      {view === "admin" && <Admin me={user} whitelist={whitelist} setWhitelist={setWhitelist} onHome={() => setView("home")} />}
    </div>
  );
}

/* ============================ BOOT ============================ */
function Boot() {
  return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 480, background: "#161d35", color: "#9aa6c7", fontFamily: "system-ui" }}>
    <div style={{ textAlign: "center" }}>
      <div className="spin" style={{ width: 44, height: 44, border: "3px solid rgba(255,107,53,.25)", borderTopColor: "#ff6b35", borderRadius: "50%", margin: "0 auto 14px" }} />
      Đang tải Uniclass Academy…
    </div>
  </div>;
}

/* ============================ STYLE =========================== */
function StyleTag() {
  return <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Playfair+Display:wght@700;900&display=swap');
    .spin{animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
    .fade{animation:fd .4s ease both}@keyframes fd{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
    .btn{cursor:pointer;border:none;border-radius:12px;font-family:inherit;font-weight:700;transition:.18s;}
    .btn:hover{transform:translateY(-1px)}
    .card{transition:.2s}
    *{box-sizing:border-box}
    ::selection{background:#ff6b35;color:#fff}
  `}</style>;
}
function Wrap({ children, max = 1040 }) {
  return <div style={{ maxWidth: max, margin: "0 auto", padding: "26px 20px 60px" }}>{children}</div>;
}
function Logo({ small }) {
  return <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
    <div style={{ width: small ? 34 : 42, height: small ? 34 : 42, borderRadius: 11, background: `linear-gradient(135deg,${C.orange},${C.orange2})`, display: "grid", placeItems: "center", boxShadow: "0 6px 18px rgba(255,107,53,.4)", fontWeight: 900, color: "#fff", fontSize: small ? 16 : 20 }}>U</div>
    <div style={{ lineHeight: 1.05 }}>
      <div style={{ fontWeight: 800, fontSize: small ? 15 : 18, letterSpacing: .5 }}>UNICLASS <span style={{ color: C.orange }}>ACADEMY</span></div>
      {!small && <div style={{ fontSize: 11, color: C.sub, letterSpacing: 1.5, textTransform: "uppercase" }}>Đào tạo nội bộ</div>}
    </div>
  </div>;
}

/* ============================ LOGIN =========================== */
function Login({ onLogin, err, seeds }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  return <div className="fade" style={{ minHeight: 600, display: "grid", placeItems: "center", padding: 20 }}>
    <div style={{ width: "100%", maxWidth: 430 }}>
      <div style={{ textAlign: "center", marginBottom: 26 }}><div style={{ display: "inline-flex" }}><Logo /></div></div>
      <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 20, padding: 28, boxShadow: "0 30px 60px rgba(0,0,0,.35)" }}>
        <h2 style={{ margin: "0 0 4px", fontSize: 22 }}>Đăng nhập</h2>
        <p style={{ margin: "0 0 20px", color: C.sub, fontSize: 13.5 }}>Khóa học nội bộ — chỉ dành cho thành viên được cấp quyền.</p>

        <button className="btn" onClick={() => email && onLogin(email, name)} style={{ width: "100%", padding: "13px", background: "#fff", color: "#202b49", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16, fontSize: 14.5 }}>
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.5 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.5 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.4 26.7 36 24 36c-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C39.9 35.9 44 30.5 44 24c0-1.3-.1-2.3-.4-3.5z"/></svg>
          Đăng nhập với Google
        </button>
        <div style={{ textAlign: "center", color: C.sub, fontSize: 12, margin: "0 0 14px" }}>— nhập thông tin tài khoản —</div>

        <label style={lbl}>Email công ty</label>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="ten@uniclass.edu.vn" style={inp} onKeyDown={e => e.key === "Enter" && email && onLogin(email, name)} />
        <label style={lbl}>Tên hiển thị (tên tài khoản Google)</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Nguyễn Văn A" style={inp} onKeyDown={e => e.key === "Enter" && email && onLogin(email, name)} />

        {err && <div style={{ background: "rgba(239,93,107,.12)", border: `1px solid ${C.red}`, color: "#ffb9c0", padding: "10px 12px", borderRadius: 10, fontSize: 13, margin: "4px 0 12px" }}>{err}</div>}

        <button className="btn" onClick={() => email && onLogin(email, name)} style={{ width: "100%", padding: 13, background: `linear-gradient(135deg,${C.orange},${C.orange2})`, color: "#fff", fontSize: 15, marginTop: 6 }}>Vào học →</button>
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14, color: C.sub, fontSize: 12.5 }}>
          <input type="checkbox" defaultChecked readOnly /> Ghi nhớ đăng nhập cho lần sau
        </label>
      </div>
      <div style={{ marginTop: 16, fontSize: 11.5, color: C.sub, lineHeight: 1.6 }}>
        <b style={{ color: "#c2cbe6" }}>Tài khoản mẫu để thử:</b><br />
        {seeds.map(s => <span key={s.email}>• {s.email} {s.admin ? "(Admin)" : `(${s.role})`}<br /></span>)}
      </div>
    </div>
  </div>;
}
const lbl = { display: "block", fontSize: 12.5, color: "#c2cbe6", margin: "12px 0 6px", fontWeight: 600 };
const inp = { width: "100%", padding: "12px 14px", borderRadius: 11, border: `1px solid ${C.line}`, background: "rgba(0,0,0,.2)", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none" };

/* ========================= ROLE SELECT ======================== */
function RoleSelect({ onPick, name }) {
  const cards = [
    { id: "sale", t: "Tôi là SALE", d: "Lộ trình tâm lý bán hàng — học theo flashcard, dựa trên cuốn “Những đòn tâm lý trong bán hàng”.", c: C.orange, ic: "📈" },
    { id: "manager", t: "Tôi là MANAGER", d: "Lộ trình Lãnh đạo theo Nguyên tắc — 8 tuần, mỗi tuần 1 buổi (60 phút) kèm bài kiểm tra & chứng chỉ.", c: "#6c8cff", ic: "🧭" },
  ];
  return <Wrap max={860}><div className="fade">
    <div style={{ textAlign: "center", marginBottom: 8, marginTop: 10 }}><div style={{ display: "inline-flex" }}><Logo /></div></div>
    <h1 style={{ textAlign: "center", fontSize: 28, margin: "18px 0 4px" }}>Chào {name?.split(" ").slice(-1)[0] || "bạn"} 👋</h1>
    <p style={{ textAlign: "center", color: C.sub, margin: "0 0 28px" }}>Bạn đang ở vị trí nào? Chọn để vào đúng lộ trình học.</p>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
      {cards.map(c => <button key={c.id} className="btn card" onClick={() => onPick(c.id)}
        style={{ textAlign: "left", padding: 26, background: C.panel, border: `1px solid ${C.line}`, borderRadius: 18 }}
        onMouseEnter={e => e.currentTarget.style.borderColor = c.c} onMouseLeave={e => e.currentTarget.style.borderColor = C.line}>
        <div style={{ width: 54, height: 54, borderRadius: 14, background: c.c + "22", display: "grid", placeItems: "center", fontSize: 26, marginBottom: 14 }}>{c.ic}</div>
        <div style={{ fontSize: 19, fontWeight: 800, color: "#fff", marginBottom: 8 }}>{c.t}</div>
        <div style={{ color: C.sub, fontSize: 13.5, lineHeight: 1.6, fontWeight: 400 }}>{c.d}</div>
        <div style={{ marginTop: 16, color: c.c, fontWeight: 700, fontSize: 14 }}>Bắt đầu →</div>
      </button>)}
    </div>
  </div></Wrap>;
}

/* ============================ HOME ============================ */
function Topbar({ user, onLogout, right }) {
  return <div style={{ borderBottom: `1px solid ${C.line}`, background: "rgba(0,0,0,.18)" }}>
    <div style={{ maxWidth: 1040, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Logo small />
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {right}
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg,${C.orange},${C.orange2})`, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13, color: "#fff" }}>{(user?.name || "U").trim()[0]?.toUpperCase()}</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.2 }}><div style={{ fontWeight: 700 }}>{user?.name}</div><div style={{ color: C.sub, fontSize: 11 }}>{user?.admin ? "Quản trị viên" : user?.email}</div></div>
        </div>
        <button className="btn" onClick={onLogout} style={{ padding: "7px 12px", background: "rgba(255,255,255,.08)", color: C.text, fontSize: 12.5, fontWeight: 600 }}>Đăng xuất</button>
      </div>
    </div>
  </div>;
}
function Home({ user, progress, onOpen, onLogout, toSale, toAdmin, switchRole, toCert }) {
  const done = progress?.completed || [];
  const pct = Math.round(done.length / LESSONS.length * 100);
  function unlocked(i) { return i === 0 || done.includes(i - 1); }
  return <div>
    <Topbar user={user} onLogout={onLogout} right={<>
      {user?.admin && <button className="btn" onClick={toAdmin} style={navBtn}>Quản trị</button>}
      <button className="btn" onClick={switchRole} style={navBtn}>Đổi vai trò</button>
    </>} />
    <Wrap><div className="fade">
      <div style={{ background: `linear-gradient(120deg,${C.navy2},${C.navy3})`, border: `1px solid ${C.line}`, borderRadius: 20, padding: "26px 28px", marginBottom: 26, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -30, top: -30, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle,rgba(255,107,53,.25),transparent 70%)" }} />
        <div style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: C.orange, fontWeight: 700 }}>Lộ trình Manager</div>
        <h1 style={{ margin: "6px 0 6px", fontSize: 27, fontFamily: "'Playfair Display',serif" }}>Lãnh đạo theo Nguyên tắc</h1>
        <p style={{ color: C.sub, margin: "0 0 18px", maxWidth: 620, lineHeight: 1.6 }}>8 tuần • mỗi tuần 1 buổi học chuyên sâu theo cuốn sách của Stephen R. Covey. Hoàn thành bài kiểm tra (đạt 8/10) để mở khóa buổi tiếp theo.</p>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 240px", minWidth: 200 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 6 }}><span style={{ color: C.sub }}>Tiến độ</span><span style={{ fontWeight: 700 }}>{done.length}/{LESSONS.length} buổi • {pct}%</span></div>
            <div style={{ height: 9, background: "rgba(0,0,0,.3)", borderRadius: 20 }}><div style={{ width: pct + "%", height: "100%", background: `linear-gradient(90deg,${C.orange},${C.gold})`, borderRadius: 20, transition: ".5s" }} /></div>
          </div>
          {progress?.certIssued && <button className="btn" onClick={toCert} style={{ padding: "11px 18px", background: `linear-gradient(135deg,${C.gold},#e09b2a)`, color: "#3a2a00" }}>🏆 Xem chứng chỉ</button>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
        {LESSONS.map((L, i) => {
          const ok = unlocked(i); const fin = done.includes(i); const score = progress?.scores?.[i];
          return <div key={i} className="card" onClick={() => ok && onOpen(i)}
            style={{ background: C.panel, border: `1px solid ${fin ? C.green + "66" : C.line}`, borderRadius: 16, padding: 18, cursor: ok ? "pointer" : "not-allowed", opacity: ok ? 1 : .55, position: "relative" }}
            onMouseEnter={e => ok && (e.currentTarget.style.transform = "translateY(-3px)")} onMouseLeave={e => e.currentTarget.style.transform = "none"}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ width: 40, height: 40, borderRadius: 11, background: fin ? C.green + "22" : C.orange + "1f", color: fin ? C.green : C.orange, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 16 }}>{fin ? "✓" : i + 1}</div>
              <span style={{ fontSize: 11, padding: "4px 9px", borderRadius: 20, background: "rgba(0,0,0,.25)", color: C.sub }}>{ok ? (fin ? `Đã đạt ${score}/10` : "Sẵn sàng") : "🔒 Khóa"}</span>
            </div>
            <div style={{ fontSize: 11.5, color: C.orange, fontWeight: 700, marginTop: 14, letterSpacing: .5 }}>TUẦN {i + 1} • {L.duration}</div>
            <div style={{ fontSize: 16.5, fontWeight: 800, color: "#fff", margin: "4px 0 6px", lineHeight: 1.3 }}>{L.title}</div>
            <div style={{ fontSize: 12.5, color: C.sub, fontStyle: "italic" }}>“{L.tagline}”</div>
          </div>;
        })}
      </div>
      <Disclaimer />
    </div></Wrap>
  </div>;
}
const navBtn = { padding: "7px 13px", background: "rgba(255,255,255,.08)", color: C.text, fontSize: 12.5, fontWeight: 600 };

/* ============================ LESSON ========================== */
function Lesson({ wi, si, setSi, onBack, onQuiz, progress }) {
  const L = LESSONS[wi]; const sm = SECTION_META[si]; const isSummary = sm.key === "summary";
  useEffect(() => { window.scrollTo?.(0, 0); }, [si]);
  return <div>
    <div style={{ borderBottom: `1px solid ${C.line}`, background: "rgba(0,0,0,.18)", position: "sticky", top: 0, zIndex: 5 }}>
      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", gap: 14 }}>
        <button className="btn" onClick={onBack} style={{ ...navBtn, padding: "8px 12px" }}>← Lộ trình</button>
        <div style={{ fontSize: 13.5 }}><b>Tuần {wi + 1}:</b> <span style={{ color: C.sub }}>{L.title}</span></div>
      </div>
    </div>
    <Wrap max={920}><div className="fade">
      {/* stepper */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 22 }}>
        {SECTION_META.map((s, i) => <button key={i} className="btn" onClick={() => setSi(i)}
          style={{ padding: "8px 12px", fontSize: 12, fontWeight: 700, background: i === si ? `linear-gradient(135deg,${C.orange},${C.orange2})` : "rgba(255,255,255,.06)", color: i === si ? "#fff" : C.sub, border: i <= si ? "none" : `1px solid ${C.line}` }}>
          {i + 1}. {s.label.replace(/^[IV]+\.\s*/, "").split("—")[0]}
        </button>)}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
        <span style={{ width: 36, height: 36, borderRadius: 10, background: C.orange + "22", color: C.orange, display: "grid", placeItems: "center", fontWeight: 800 }}>{sm.icon}</span>
        <div><div style={{ fontSize: 11, color: C.orange, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>{sm.tag}</div>
          <h2 style={{ margin: 0, fontSize: 22 }}>{sm.label}</h2></div>
      </div>
      <div style={{ height: 1, background: C.line, margin: "16px 0 18px" }} />

      <Markdown md={L.sections[sm.key]} />

      {isSummary && <Summary wi={wi} L={L} />}

      {/* nav */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 34, gap: 12 }}>
        <button className="btn" disabled={si === 0} onClick={() => setSi(si - 1)} style={{ padding: "12px 18px", background: "rgba(255,255,255,.08)", color: si === 0 ? "#55608a" : C.text, opacity: si === 0 ? .5 : 1 }}>← Phần trước</button>
        {si < SECTION_META.length - 1
          ? <button className="btn" onClick={() => setSi(si + 1)} style={{ padding: "12px 22px", background: `linear-gradient(135deg,${C.orange},${C.orange2})`, color: "#fff" }}>Tiếp theo →</button>
          : <button className="btn" onClick={onQuiz} style={{ padding: "12px 24px", background: `linear-gradient(135deg,${C.green},#2aa073)`, color: "#fff", fontSize: 15 }}>📝 Làm bài kiểm tra ({L.quiz.length} câu)</button>}
      </div>
    </div></Wrap>
  </div>;
}
function DriveEmbed({ id, title, ratio }) {
  if (!id) return <div style={{ padding: 30, textAlign: "center", color: C.sub, border: `1px dashed ${C.line}`, borderRadius: 12 }}>[ {title} — chưa gắn ID ]</div>;
  return <div style={{ position: "relative", paddingTop: ratio || "56.25%", borderRadius: 14, overflow: "hidden", border: `1px solid ${C.line}`, background: "#000" }}>
    <iframe src={`https://drive.google.com/file/d/${id}/preview`} title={title} allow="autoplay" allowFullScreen
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }} />
  </div>;
}
function Summary({ wi, L }) {
  return <div style={{ marginTop: 26 }}>
    <div style={{ display: "grid", gap: 22 }}>
      <div>
        <div style={subHead}><span style={dot} /> 🎬 Video bài giảng — Tuần {wi + 1}</div>
        <DriveEmbed id={L.video} title={`Video tuần ${wi + 1}`} />
      </div>
      <div>
        <div style={subHead}><span style={dot} /> 🖼️ Infographic tổng hợp — Tuần {wi + 1}</div>
        <DriveEmbed id={L.infographic} title={`Infographic tuần ${wi + 1}`} ratio="70%" />
      </div>
    </div>
    <div style={{ marginTop: 20, padding: "14px 16px", background: "rgba(54,192,138,.08)", border: `1px solid ${C.green}55`, borderRadius: 12, color: "#bdf0db", fontSize: 13.5 }}>
      ✅ Bạn đã đi hết nội dung Tuần {wi + 1}. Hoàn thành bài kiểm tra (đạt tối thiểu <b>8/10 câu</b>) để mở khóa buổi học tiếp theo.
    </div>
  </div>;
}
const subHead = { display: "flex", alignItems: "center", gap: 9, fontSize: 15, fontWeight: 800, marginBottom: 12, color: "#fff" };
const dot = { width: 8, height: 8, borderRadius: 2, background: "#ff6b35", transform: "rotate(45deg)" };

/* ============================ QUIZ ============================ */
function Quiz({ wi, qs, setQs, onSubmit, onBack }) {
  const q = LESSONS[wi].quiz;
  const answered = qs.answers.filter(a => a >= 0).length;
  function pick(qi, oi) { const a = [...qs.answers]; a[qi] = oi; setQs({ ...qs, answers: a }); }
  return <Wrap max={780}><div className="fade">
    <button className="btn" onClick={onBack} style={{ ...navBtn, padding: "8px 12px", marginBottom: 16 }}>← Quay lại bài học</button>
    <h2 style={{ margin: "0 0 4px" }}>📝 Bài kiểm tra — Tuần {wi + 1}</h2>
    <p style={{ color: C.sub, margin: "0 0 18px", fontSize: 13.5 }}>Chọn 1 đáp án cho mỗi câu. Cần đạt <b style={{ color: C.gold }}>8/10</b> để qua bài. Đã trả lời {answered}/{q.length}.</p>
    {q.map((it, qi) => <div key={qi} style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, padding: 18, marginBottom: 14 }}>
      <div style={{ fontWeight: 700, marginBottom: 12, lineHeight: 1.5 }}><span style={{ color: C.orange }}>Câu {qi + 1}.</span> {it.q}</div>
      <div style={{ display: "grid", gap: 8 }}>
        {it.opts.map((o, oi) => { const sel = qs.answers[qi] === oi;
          return <button key={oi} className="btn" onClick={() => pick(qi, oi)} style={{ textAlign: "left", padding: "11px 14px", fontWeight: 500, fontSize: 13.5, display: "flex", gap: 10, alignItems: "center", background: sel ? C.orange + "26" : "rgba(0,0,0,.18)", border: `1px solid ${sel ? C.orange : C.line}`, color: C.text }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${sel ? C.orange : C.sub}`, display: "grid", placeItems: "center", flexShrink: 0, fontSize: 11, fontWeight: 800, color: sel ? "#fff" : C.sub, background: sel ? C.orange : "transparent" }}>{"ABCD"[oi]}</span>
            {o}</button>; })}
      </div>
    </div>)}
    <button className="btn" disabled={answered < q.length} onClick={onSubmit} style={{ width: "100%", padding: 15, marginTop: 6, background: answered < q.length ? "rgba(255,255,255,.1)" : `linear-gradient(135deg,${C.green},#2aa073)`, color: answered < q.length ? C.sub : "#fff", fontSize: 15.5 }}>
      {answered < q.length ? `Còn ${q.length - answered} câu chưa trả lời` : "Nộp bài →"}
    </button>
  </div></Wrap>;
}

/* =========================== RESULT =========================== */
function Result({ wi, qs, onRetry, onReview, onHome, onCert }) {
  const { score, pass, allDone } = qs;
  return <Wrap max={560}><div className="fade" style={{ textAlign: "center", paddingTop: 30 }}>
    <div style={{ width: 96, height: 96, borderRadius: "50%", margin: "0 auto 18px", display: "grid", placeItems: "center", fontSize: 46, background: pass ? C.green + "22" : C.red + "22", border: `2px solid ${pass ? C.green : C.red}` }}>{pass ? "🎉" : "💪"}</div>
    <h1 style={{ margin: "0 0 6px", fontSize: 28 }}>{pass ? "Chúc mừng, bạn đã qua bài!" : "Chưa đạt, cố lên nhé!"}</h1>
    <div style={{ fontSize: 44, fontWeight: 900, color: pass ? C.green : C.red, margin: "10px 0" }}>{score}<span style={{ fontSize: 22, color: C.sub }}>/10</span></div>
    <p style={{ color: C.sub, margin: "0 0 26px" }}>{pass ? `Bạn đã hoàn thành Tuần ${wi + 1}.` : "Bạn cần đạt tối thiểu 8/10 để mở khóa buổi tiếp theo."}</p>

    {pass ? <div style={{ display: "grid", gap: 10 }}>
      {allDone && <button className="btn" onClick={onCert} style={{ padding: 15, background: `linear-gradient(135deg,${C.gold},#e09b2a)`, color: "#3a2a00", fontSize: 16 }}>🏆 Nhận chứng chỉ hoàn thành khóa học</button>}
      <button className="btn" onClick={onHome} style={{ padding: 14, background: `linear-gradient(135deg,${C.orange},${C.orange2})`, color: "#fff", fontSize: 15 }}>{allDone ? "Về trang lộ trình" : "Tiếp tục buổi học tiếp theo →"}</button>
    </div>
      : <div style={{ display: "grid", gap: 10 }}>
        <button className="btn" onClick={onRetry} style={{ padding: 14, background: `linear-gradient(135deg,${C.orange},${C.orange2})`, color: "#fff", fontSize: 15 }}>🔄 Làm lại bài kiểm tra</button>
        <button className="btn" onClick={onReview} style={{ padding: 14, background: "rgba(255,255,255,.1)", color: C.text, fontSize: 15 }}>📖 Xem lại phần lý thuyết</button>
      </div>}
  </div></Wrap>;
}

/* ========================= CERTIFICATE ======================== */
function Certificate({ user, progress, onHome }) {
  const ref = useRef(null);
  const date = progress?.certDate ? new Date(progress.certDate) : new Date();
  const dstr = `Ngày ${date.getDate()} tháng ${date.getMonth() + 1} năm ${date.getFullYear()}`;
  function download() {
    const cv = document.createElement("canvas"); cv.width = 1400; cv.height = 990; const x = cv.getContext("2d");
    x.fillStyle = "#fbf7ef"; x.fillRect(0, 0, 1400, 990);
    x.strokeStyle = "#161d35"; x.lineWidth = 10; x.strokeRect(34, 34, 1332, 922);
    x.strokeStyle = "#ff6b35"; x.lineWidth = 3; x.strokeRect(54, 54, 1292, 882);
    x.textAlign = "center";
    x.fillStyle = "#ff6b35"; x.font = "900 30px Georgia"; x.fillText("UNICLASS ACADEMY", 700, 150);
    x.fillStyle = "#6a7280"; x.font = "600 18px Georgia"; x.fillText("ĐÀO TẠO NỘI BỘ", 700, 182);
    x.fillStyle = "#161d35"; x.font = "900 56px Georgia"; x.fillText("CHỨNG CHỈ HOÀN THÀNH", 700, 300);
    x.fillStyle = "#6a7280"; x.font = "italic 22px Georgia"; x.fillText("Chứng nhận học viên", 700, 360);
    x.fillStyle = "#161d35"; x.font = "900 60px Georgia"; x.fillText(user.name, 700, 440);
    x.strokeStyle = "#ff6b35"; x.lineWidth = 2; x.beginPath(); x.moveTo(450, 462); x.lineTo(950, 462); x.stroke();
    x.fillStyle = "#3a4256"; x.font = "22px Georgia";
    x.fillText("đã hoàn thành xuất sắc khóa học 8 tuần", 700, 525);
    x.fillStyle = "#161d35"; x.font = "bold 30px Georgia"; x.fillText("“Lãnh đạo theo Nguyên tắc”", 700, 575);
    x.fillStyle = "#6a7280"; x.font = "18px Georgia"; x.fillText(dstr, 700, 660);
    x.fillStyle = "#161d35"; x.font = "italic bold 34px Georgia"; x.fillText("Hoàng Thị Ngọc Anh", 700, 800);
    x.strokeStyle = "#9aa0ad"; x.lineWidth = 1; x.beginPath(); x.moveTo(540, 820); x.lineTo(860, 820); x.stroke();
    x.fillStyle = "#3a4256"; x.font = "bold 17px Georgia"; x.fillText("Ms. Hoàng Thị Ngọc Anh", 700, 848);
    x.fillStyle = "#6a7280"; x.font = "15px Georgia"; x.fillText("Giám đốc Trung tâm Telesale Uni", 700, 872);
    const a = document.createElement("a"); a.href = cv.toDataURL("image/png"); a.download = `ChungChi_${user.name.replace(/\s+/g, "_")}.png`; a.click();
  }
  return <Wrap max={860}><div className="fade" style={{ textAlign: "center" }}>
    <h1 style={{ fontSize: 26, margin: "12px 0 6px" }}>🎉 Chúc mừng {user.name}!</h1>
    <p style={{ color: C.sub, margin: "0 0 22px" }}>Bạn đã hoàn thành trọn vẹn khóa học “Lãnh đạo theo Nguyên tắc”.</p>

    <div ref={ref} style={{ background: "#fbf7ef", color: "#161d35", borderRadius: 8, padding: 0, position: "relative", boxShadow: "0 30px 70px rgba(0,0,0,.45)", textAlign: "center" }}>
      <div style={{ border: "8px solid #161d35", margin: 0 }}>
        <div style={{ border: "2px solid #ff6b35", margin: 12, padding: "40px 30px 34px" }}>
          <div style={{ color: C.orange, fontWeight: 900, letterSpacing: 2, fontFamily: "Georgia,serif" }}>UNICLASS ACADEMY</div>
          <div style={{ color: "#6a7280", fontSize: 12, letterSpacing: 3, marginTop: 4 }}>ĐÀO TẠO NỘI BỘ</div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: 34, margin: "26px 0 4px" }}>CHỨNG CHỈ HOÀN THÀNH</div>
          <div style={{ color: "#6a7280", fontStyle: "italic", marginBottom: 18 }}>Chứng nhận học viên</div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: 40, color: "#161d35" }}>{user.name}</div>
          <div style={{ width: 280, height: 2, background: C.orange, margin: "10px auto 18px" }} />
          <div style={{ color: "#3a4256", fontSize: 15 }}>đã hoàn thành xuất sắc khóa học 8 tuần</div>
          <div style={{ fontWeight: 800, fontSize: 21, margin: "8px 0 4px" }}>“Lãnh đạo theo Nguyên tắc”</div>
          <div style={{ color: "#6a7280", fontSize: 13, marginTop: 8 }}>{dstr}</div>
          <div style={{ marginTop: 42 }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontStyle: "italic", fontWeight: 700, fontSize: 26, color: "#161d35" }}>Hoàng Thị Ngọc Anh</div>
            <div style={{ width: 220, height: 1, background: "#aaa", margin: "6px auto" }} />
            <div style={{ fontWeight: 700, fontSize: 13 }}>Ms. Hoàng Thị Ngọc Anh</div>
            <div style={{ color: "#6a7280", fontSize: 12 }}>Giám đốc Trung tâm Telesale Uni</div>
          </div>
        </div>
      </div>
    </div>

    <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 22 }}>
      <button className="btn" onClick={download} style={{ padding: "13px 22px", background: `linear-gradient(135deg,${C.gold},#e09b2a)`, color: "#3a2a00", fontSize: 15 }}>⬇ Tải chứng chỉ (PNG)</button>
      <button className="btn" onClick={onHome} style={{ padding: "13px 22px", background: "rgba(255,255,255,.1)", color: C.text }}>Về trang chủ</button>
    </div>
  </div></Wrap>;
}

/* ============================ SALE ============================ */
function SaleTrack({ user, onBack, switchRole }) {
  const [idx, setIdx] = useState(0); const [flip, setFlip] = useState(false);
  const card = SALE_DECK[idx];
  function go(d) { setFlip(false); setIdx((idx + d + SALE_DECK.length) % SALE_DECK.length); }
  return <div>
    <Topbar user={user} onLogout={onBack} right={<button className="btn" onClick={switchRole} style={navBtn}>Đổi vai trò</button>} />
    <Wrap max={760}><div className="fade">
      <div style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: C.orange, fontWeight: 700 }}>Lộ trình Sale</div>
      <h1 style={{ margin: "6px 0 4px", fontSize: 26 }}>Những đòn tâm lý trong bán hàng</h1>
      <p style={{ color: C.sub, margin: "0 0 6px" }}>Học theo flashcard — lật thẻ để xem giải thích. <b style={{ color: C.gold }}>Khung mẫu</b> đã dựng sẵn, nội dung chi tiết sẽ được bổ sung sau.</p>
      <div style={{ color: C.sub, fontSize: 13, marginBottom: 18 }}>Thẻ {idx + 1}/{SALE_DECK.length}</div>

      <div onClick={() => setFlip(!flip)} className="card" style={{ cursor: "pointer", minHeight: 320, borderRadius: 20, padding: 32, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", border: `1px solid ${C.line}`, background: flip ? `linear-gradient(135deg,${C.navy3},${C.panel})` : `linear-gradient(135deg,${C.orange},${C.orange2})` }}>
        {!flip ? <>
          <div style={{ fontSize: 12, letterSpacing: 2, color: "rgba(255,255,255,.8)", textTransform: "uppercase", marginBottom: 10 }}>{card.cat}</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#fff" }}>{card.front}</div>
          <div style={{ marginTop: 22, fontSize: 12.5, color: "rgba(255,255,255,.85)" }}>Nhấn để lật thẻ ↻</div>
        </> : <>
          <div style={{ fontSize: 12, color: C.orange, letterSpacing: 1, marginBottom: 10, fontWeight: 700 }}>GIẢI THÍCH</div>
          <div style={{ fontSize: 16, color: C.text, lineHeight: 1.7 }}>{card.back}</div>
        </>}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
        <button className="btn" onClick={() => go(-1)} style={{ padding: "12px 20px", background: "rgba(255,255,255,.1)", color: C.text }}>← Trước</button>
        <button className="btn" onClick={() => setFlip(!flip)} style={{ padding: "12px 20px", background: "rgba(255,255,255,.1)", color: C.text }}>↻ Lật thẻ</button>
        <button className="btn" onClick={() => go(1)} style={{ padding: "12px 20px", background: `linear-gradient(135deg,${C.orange},${C.orange2})`, color: "#fff" }}>Tiếp →</button>
      </div>
      <Disclaimer />
    </div></Wrap>
  </div>;
}

/* =========================== ADMIN ============================ */
function Admin({ me, whitelist, setWhitelist, onHome }) {
  const [rows, setRows] = useState([]);
  const [nm, setNm] = useState(""); const [em, setEm] = useState(""); const [ro, setRo] = useState("manager"); const [ad, setAd] = useState(false);
  async function refresh() {
    const keys = await slist("progress::", true); const out = [];
    for (const k of keys) { const p = await sget(k, true); if (p) out.push({ email: k.replace("progress::", ""), ...p }); }
    setRows(out);
  }
  useEffect(() => { refresh(); }, []);
  async function addMember() {
    if (!em.trim()) return;
    const wl = [...whitelist.filter(w => w.email.toLowerCase() !== em.toLowerCase()), { email: em.trim(), name: nm.trim() || em.trim(), role: ro, admin: ad }];
    setWhitelist(wl); await sset("whitelist", wl, true); setNm(""); setEm(""); setAd(false);
  }
  async function removeMember(email) {
    if (email.toLowerCase() === me.email.toLowerCase()) return;
    const wl = whitelist.filter(w => w.email.toLowerCase() !== email.toLowerCase());
    setWhitelist(wl); await sset("whitelist", wl, true);
  }
  async function resetProgress(email) { await sdel("progress::" + email.toLowerCase(), true); refresh(); }
  function prog(email) { return rows.find(r => r.email.toLowerCase() === email.toLowerCase()); }

  return <div>
    <Topbar user={me} onLogout={onHome} right={<button className="btn" onClick={onHome} style={navBtn}>← Trang học</button>} />
    <Wrap><div className="fade">
      <h1 style={{ fontSize: 24, margin: "6px 0 4px" }}>Bảng điều khiển Quản trị</h1>
      <p style={{ color: C.sub, margin: "0 0 22px" }}>Quản lý danh sách truy cập (whitelist) và theo dõi tiến độ học của thành viên.</p>

      <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, padding: 18, marginBottom: 22 }}>
        <div style={{ fontWeight: 800, marginBottom: 12 }}>➕ Thêm / cấp quyền thành viên</div>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr .8fr auto auto", gap: 10, alignItems: "center" }}>
          <input value={em} onChange={e => setEm(e.target.value)} placeholder="email@uniclass.edu.vn" style={inp} />
          <input value={nm} onChange={e => setNm(e.target.value)} placeholder="Họ tên" style={inp} />
          <select value={ro} onChange={e => setRo(e.target.value)} style={{ ...inp, padding: "11px" }}><option value="manager">Manager</option><option value="sale">Sale</option></select>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: C.sub }}><input type="checkbox" checked={ad} onChange={e => setAd(e.target.checked)} /> Admin</label>
          <button className="btn" onClick={addMember} style={{ padding: "11px 16px", background: `linear-gradient(135deg,${C.orange},${C.orange2})`, color: "#fff" }}>Lưu</button>
        </div>
      </div>

      <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", fontWeight: 800, borderBottom: `1px solid ${C.line}` }}>👥 Thành viên ({whitelist.length})</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ color: C.sub, textAlign: "left" }}>
              {["Họ tên", "Email", "Vai trò", "Tiến độ", "Chứng chỉ", ""].map(h => <th key={h} style={{ padding: "10px 16px", fontWeight: 600, borderBottom: `1px solid ${C.line}`, whiteSpace: "nowrap" }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {whitelist.map(w => { const p = prog(w.email); const done = p?.completed?.length || 0;
                return <tr key={w.email} style={{ borderBottom: `1px solid ${C.line}` }}>
                  <td style={td}>{w.name} {w.admin && <span style={badge}>ADMIN</span>}</td>
                  <td style={{ ...td, color: C.sub }}>{w.email}</td>
                  <td style={td}><span style={{ ...badge, background: w.role === "sale" ? C.orange + "22" : "#6c8cff22", color: w.role === "sale" ? C.orange : "#9db4ff" }}>{w.role}</span></td>
                  <td style={td}>{p ? <span><b>{done}</b>/8 buổi</span> : <span style={{ color: C.sub }}>chưa học</span>}</td>
                  <td style={td}>{p?.certIssued ? <span style={{ color: C.gold }}>🏆 Đã cấp</span> : <span style={{ color: C.sub }}>—</span>}</td>
                  <td style={{ ...td, whiteSpace: "nowrap" }}>
                    {p && <button className="btn" onClick={() => resetProgress(w.email)} style={miniBtn}>Reset</button>}
                    {w.email.toLowerCase() !== me.email.toLowerCase() && <button className="btn" onClick={() => removeMember(w.email)} style={{ ...miniBtn, color: C.red, marginLeft: 6 }}>Xóa</button>}
                  </td>
                </tr>; })}
            </tbody>
          </table>
        </div>
      </div>
      <button className="btn" onClick={refresh} style={{ ...navBtn, marginTop: 14 }}>↻ Làm mới tiến độ</button>
      <Disclaimer admin />
    </div></Wrap>
  </div>;
}
const td = { padding: "11px 16px", verticalAlign: "middle" };
const badge = { fontSize: 10, padding: "2px 7px", borderRadius: 6, background: C.gold + "22", color: C.gold, fontWeight: 800, marginLeft: 6 };
const miniBtn = { padding: "5px 10px", background: "rgba(255,255,255,.08)", color: C.text, fontSize: 11.5, fontWeight: 600 };

/* ========================= DISCLAIMER ========================= */
function Disclaimer({ admin }) {
  return <div style={{ marginTop: 34, padding: "14px 16px", background: "rgba(0,0,0,.2)", border: `1px dashed ${C.line}`, borderRadius: 12, color: C.sub, fontSize: 11.5, lineHeight: 1.6 }}>
    ℹ️ <b style={{ color: "#c2cbe6" }}>Bản nguyên mẫu (prototype):</b> dữ liệu học tập, danh sách truy cập và tiến độ được lưu bền vững và tự nhớ đăng nhập.
    {admin ? " Danh sách & tiến độ dùng chung để Admin theo dõi." : " Khi triển khai thật, đăng nhập Google (OAuth) và kiểm soát whitelist phía máy chủ cần một backend để bảo mật tuyệt đối."}
  </div>;
}
