/* NỘI DUNG HỌC – tách riêng khỏi phần chạy ứng dụng để dễ bổ sung.
   Thêm bài mới: chép một khối lesson(...) rồi sửa. Mỗi dòng là một mục, các cột ngăn bằng dấu |
   words: cụm từ | IPA | nghĩa
   lines: câu | nghĩa | cách đọc (CHỮ HOA = nhấn, dấu ‿ = nối âm)
   talk:  người nói | câu | nghĩa
   speak: nhiệm vụ nói bằng tiếng Việt | câu gợi ý */
window.CONTENT = { lessons: [], sounds: [], packs: [], scenes: [], topics: [] };
{
const rows = (s, keys) => s.trim().split('\n').map(r => Object.fromEntries(r.split('|').map((v, i) => [keys[i], v.trim()])));
const lesson = (id, title, vi, goal, words, lines, talk, speak) => CONTENT.lessons.push({
  id, title, vi, goal,
  words: rows(words, ['en', 'ipa', 'vi']), lines: rows(lines, ['en', 'vi', 'say']),
  talk: rows(talk, ['who', 'en', 'vi']), speak: rows(speak, ['vi', 'en'])
});

lesson('greetings', 'Meeting someone new', 'Chào hỏi và giới thiệu bản thân', 'Mở lời, nói tên, quê quán, công việc mà không đọc thuộc lòng.', `
Nice to meet you.|/naɪs tə ˈmiːtʃu/|Rất vui được gặp bạn
I'm from ...|/aɪm frəm/|Tôi đến từ ...
originally|/əˈrɪdʒənəli/|gốc là, vốn là
based in|/beɪst ɪn/|hiện sống và làm việc ở
for a living|/fɚ ə ˈlɪvɪŋ/|để kiếm sống (nói về nghề)
I work as a ...|/aɪ wɝːk əz ə/|Tôi làm nghề ...
You can call me ...|/ju kən ˈkɑːl mi/|Cứ gọi tôi là ...
How about you?|/ˈhaʊ əbaʊt ju/|Còn bạn thì sao?
in my free time|/ɪn maɪ friː taɪm/|lúc rảnh
What brings you here?|/wʌt brɪŋz ju hɪr/|Điều gì đưa bạn tới đây?`, `
Hi, I'm Linh. Nice to meet you.|Chào, mình là Linh. Rất vui được gặp bạn.|hi, I'm LINH. NICE to MEET‿you
I'm originally from Hue, but I live in Saigon now.|Mình gốc Huế nhưng giờ sống ở Sài Gòn.|I'm‿oRIginally from HUE, but‿I LIVE‿in saiGON now
What do you do for a living?|Bạn làm nghề gì?|WHAT do you DO for‿a LIVing ↘
I teach math at a middle school.|Mình dạy toán ở trường cấp hai.|I TEACH MATH‿at‿a MIDdle school
How about you?|Còn bạn?|how‿about YOU ↘
It was great talking to you.|Nói chuyện với bạn vui lắm.|it was GREAT TALKing to you`, `
A|Hi, I don't think we've met. I'm Mike.|Chào bạn, hình như mình chưa gặp nhau. Mình là Mike.
B|Hi Mike, I'm Linh. Nice to meet you.|Chào Mike, mình là Linh. Rất vui được gặp bạn.
A|Nice to meet you too. So, what do you do?|Mình cũng vậy. Bạn làm gì thế?
B|I'm a teacher. I teach math. How about you?|Mình là giáo viên, dạy toán. Còn bạn?
A|I'm an engineer. Are you from around here?|Mình là kỹ sư. Bạn người ở đây à?
B|Not really. I'm originally from Hue.|Không hẳn. Mình gốc Huế.
A|Oh, I love Hue! The food there is amazing.|Ồ, mình mê Huế lắm! Đồ ăn ở đó tuyệt vời.`, `
Giới thiệu tên, quê và nơi bạn đang sống.|I'm Linh. I'm originally from Hue, but I live in Saigon now.
Nói bạn làm nghề gì, rồi hỏi lại người kia.|I work as a teacher. How about you?
Chào tạm biệt sau một cuộc trò chuyện vui.|It was great talking to you. See you around!`);

lesson('how-are-you', 'How are you doing?', 'Hỏi thăm sức khỏe', 'Hỏi thăm và trả lời có chi tiết, thay cho câu "I am fine, thank you, and you?".', `
How's it going?|/haʊz ɪt ˈɡoʊɪŋ/|Dạo này thế nào?
pretty good|/ˈprɪɾi ɡʊd/|khá ổn
not bad|/nɑːt bæd/|cũng được
I can't complain.|/aɪ kænt kəmˈpleɪn/|Không có gì để than phiền
a little tired|/ə ˈlɪɾəl ˈtaɪɚd/|hơi mệt
under the weather|/ˈʌndɚ ðə ˈweðɚ/|không được khỏe
catch a cold|/kætʃ ə koʊld/|bị cảm
get some rest|/ɡet səm rest/|nghỉ ngơi một chút
feel better|/fiːl ˈbeɾɚ/|thấy khỏe hơn
take care|/teɪk ker/|giữ sức khỏe nhé`, `
Hey, how's it going?|Chào, dạo này sao rồi?|HEY, how's‿it GOing ↘
Pretty good, thanks. How about you?|Khá ổn, cảm ơn. Còn bạn?|pretty GOOD, THANKS. how‿about YOU
I'm a little tired, to be honest.|Thật ra mình hơi mệt.|I'm‿a little TIred, to be‿HOnest
I think I'm coming down with a cold.|Hình như mình sắp bị cảm.|I THINK‿I'm COMing DOWN with‿a COLD
You should get some rest.|Bạn nên nghỉ ngơi đi.|you should GET some REST
I hope you feel better soon.|Mong bạn mau khỏe.|I HOPE you feel BETter SOON`, `
A|Hey, how's it going?|Này, dạo này sao rồi?
B|Not great, actually. I'm a little under the weather.|Không ổn lắm. Mình hơi mệt trong người.
A|Oh no, what's wrong?|Ôi, sao thế?
B|I think I caught a cold. I have a sore throat.|Chắc mình bị cảm. Mình đau họng.
A|That's no fun. Did you get any sleep?|Khổ thân. Bạn có ngủ được không?
B|Not much. I'm going home early today.|Không nhiều. Hôm nay mình về sớm.
A|Good idea. Get some rest and feel better!|Phải đấy. Nghỉ ngơi rồi mau khỏe nhé!`, `
Trả lời "How's it going?" và thêm một chi tiết thật về ngày hôm nay của bạn.|Pretty good! I just finished a busy week.
Nói rằng bạn hơi mệt và vì sao.|I'm a little tired. I stayed up late last night.
Bạn của bạn bị cảm. Hãy nói một câu quan tâm.|Oh no, I hope you feel better soon.`);

lesson('friends', 'Catching up with friends', 'Trò chuyện với bạn bè', 'Rủ rê, hỏi chuyện, phản ứng tự nhiên khi bạn kể chuyện.', `
catch up|/kætʃ ʌp/|hàn huyên, cập nhật chuyện
hang out|/hæŋ aʊt/|đi chơi, tụ tập
What have you been up to?|/wʌt əv jə bɪn ʌp tə/|Dạo này bạn làm gì?
grab a coffee|/ɡræb ə ˈkɑːfi/|đi uống cà phê
I'm down.|/aɪm daʊn/|Mình tham gia (thân mật)
No way!|/noʊ weɪ/|Không thể nào!
That's awesome.|/ðæts ˈɑːsəm/|Tuyệt quá
run late|/rʌn leɪt/|bị trễ
It's been a while.|/ɪts bɪn ə waɪl/|Lâu rồi nhỉ
Let me know.|/lemi ˈnoʊ/|Báo mình nhé`, `
What have you been up to lately?|Dạo này bạn làm gì?|WHAT‿have you been‿UP to LATEly ↘
It's been a while! We should catch up.|Lâu quá rồi! Mình gặp nhau hàn huyên đi.|it's BEEN‿a WHILE! we should catch‿UP
Do you want to grab a coffee this weekend?|Cuối tuần này đi cà phê không?|do you WANT to GRAB‿a COFfee this WEEKend ↗
I'm down. What time works for you?|Mình đi. Mấy giờ thì tiện cho bạn?|I'm DOWN. what TIME WORKS for you ↘
Sorry, I'm running a little late.|Xin lỗi, mình tới trễ một chút.|SORry, I'm RUNning‿a little LATE
No way! Tell me everything.|Không thể nào! Kể hết cho mình nghe đi.|NO WAY! TELL me‿EVerything`, `
A|Hey! It's been a while. What have you been up to?|Này! Lâu quá. Dạo này làm gì thế?
B|I know, right? I just started a new job.|Ừ nhỉ! Mình vừa đi làm chỗ mới.
A|No way! That's awesome. How is it?|Thật á! Tuyệt quá. Thấy sao?
B|It's busy, but I really like my team.|Bận, nhưng mình rất thích nhóm của mình.
A|We should catch up. Are you free on Saturday?|Gặp nhau hàn huyên đi. Thứ bảy rảnh không?
B|Yeah, I'm down. How about that new coffee shop?|Rảnh, đi chứ. Quán cà phê mới kia nhé?
A|Sounds good. See you at three.|Được đấy. Ba giờ gặp nhé.`, `
Rủ một người bạn đi cà phê cuối tuần này.|Do you want to grab a coffee this weekend?
Kể một việc bạn làm gần đây.|I've been pretty busy. I just started learning English again.
Nhắn bạn rằng bạn sẽ tới trễ mười phút.|Sorry, I'm running ten minutes late.`);

lesson('food', 'At a restaurant', 'Nhà hàng, quán cà phê', 'Gọi món lịch sự, hỏi món, xin hóa đơn.', `
Can I get ...?|/kən aɪ ɡet/|Cho tôi ...
for here or to go|/fɚ hɪr ɚ tə ɡoʊ/|dùng tại đây hay mang đi
I'll have the ...|/aɪl hæv ðə/|Tôi dùng món ...
What do you recommend?|/wʌt də jə ˌrekəˈmend/|Bạn gợi ý món nào?
appetizer|/ˈæpəˌtaɪzɚ/|món khai vị
less ice|/les aɪs/|ít đá
on the side|/ɑːn ðə saɪd/|để riêng
I'm allergic to ...|/aɪm əˈlɝːdʒɪk tə/|Tôi dị ứng với ...
the check|/ðə tʃek/|hóa đơn (kiểu Mỹ)
leave a tip|/liːv ə tɪp/|để lại tiền tip`, `
Can I get a large iced coffee, please?|Cho tôi một cà phê đá cỡ lớn.|can‿I GET‿a LARGE‿iced COFfee, PLEASE
What do you recommend?|Bạn gợi ý món nào?|WHAT do you recomMEND ↘
I'll have the grilled chicken.|Tôi dùng món gà nướng.|I'll HAVE the GRILLED CHICKen
Could I have the sauce on the side?|Cho tôi để riêng nước sốt được không?|could‿I have the SAUCE‿on the SIDE ↗
I'm allergic to shrimp.|Tôi bị dị ứng tôm.|I'm‿alLERgic to SHRIMP
Could we get the check, please?|Cho chúng tôi xin hóa đơn.|could we GET the CHECK, please ↗`, `
A|Hi there! Are you ready to order?|Chào anh chị! Mình gọi món chưa ạ?
B|Almost. What do you recommend?|Sắp rồi. Bạn gợi ý món nào?
A|The grilled salmon is really popular.|Cá hồi nướng rất được ưa chuộng ạ.
B|Great, I'll have that. Could I get the sauce on the side?|Hay quá, tôi lấy món đó. Cho để riêng nước sốt nhé?
A|Of course. Anything to drink?|Dạ được. Mình uống gì ạ?
B|Just water, please. No ice.|Nước lọc thôi. Không đá.
A|You got it. I'll be right back.|Vâng ạ. Tôi quay lại ngay.`, `
Gọi một món bạn thích và một đồ uống.|Can I get the beef noodle soup and an iced tea, please?
Nói bạn dị ứng hoặc không ăn được một món.|I'm allergic to peanuts. Does this have any peanuts in it?
Xin hóa đơn sau khi ăn xong.|Could we get the check, please?`);

lesson('shopping', 'Shopping and paying', 'Mua sắm và thanh toán', 'Hỏi size, thử đồ, trả giá nhẹ nhàng, thanh toán.', `
I'm just looking.|/aɪm dʒəst ˈlʊkɪŋ/|Tôi chỉ xem thôi
try it on|/traɪ ɪt ɑːn/|mặc thử
fitting room|/ˈfɪɾɪŋ ruːm/|phòng thử đồ
a smaller size|/ə ˈsmɑːlɚ saɪz/|cỡ nhỏ hơn
on sale|/ɑːn seɪl/|đang giảm giá
How much is this?|/haʊ mʌtʃ ɪz ðɪs/|Cái này bao nhiêu?
a good deal|/ə ɡʊd diːl/|giá hời
pay by card|/peɪ baɪ kɑːrd/|trả bằng thẻ
receipt|/rɪˈsiːt/|hóa đơn (chữ p câm)
return policy|/rɪˈtɝːn ˈpɑːləsi/|chính sách đổi trả`, `
I'm just looking, thanks.|Tôi chỉ xem thôi, cảm ơn.|I'm just LOOKing, THANKS
Do you have this in a smaller size?|Cái này có cỡ nhỏ hơn không?|do you HAVE this‿in‿a SMALLer SIZE ↗
Can I try this on?|Tôi thử cái này được không?|can‿I TRY this‿ON ↗
How much is this?|Cái này bao nhiêu tiền?|HOW MUCH‿is THIS ↘
Can I pay by card?|Tôi trả bằng thẻ được không?|can‿I PAY by CARD ↗
Can I get a receipt, please?|Cho tôi xin hóa đơn.|can‿I GET‿a reCEIPT, please ↗`, `
A|Hi, can I help you find anything?|Chào chị, chị cần tìm gì ạ?
B|Yes, do you have this shirt in a medium?|Vâng, áo này có size M không ạ?
A|Let me check. Yes, here you go.|Để em xem. Có ạ, của chị đây.
B|Thanks. Can I try it on?|Cảm ơn. Tôi thử được không?
A|Sure, the fitting room is over there.|Dạ được, phòng thử ở đằng kia ạ.
B|It fits great. Is it on sale?|Vừa lắm. Có giảm giá không?
A|Yes, it's twenty percent off today.|Có ạ, hôm nay giảm hai mươi phần trăm.`, `
Hỏi mua một món đồ với cỡ hoặc màu khác.|Do you have these shoes in black?
Nhân viên tới hỏi nhưng bạn chỉ muốn xem.|I'm just looking, thanks.
Nói bạn muốn trả lại một món đồ và lý do.|I'd like to return this. It doesn't fit.`);

lesson('travel', 'Airport and hotel', 'Du lịch, khách sạn, sân bay', 'Làm thủ tục, nhận phòng, báo sự cố trong phòng.', `
check in|/tʃek ɪn/|làm thủ tục, nhận phòng
boarding pass|/ˈbɔːrdɪŋ pæs/|thẻ lên máy bay
carry-on|/ˈkeri ɑːn/|hành lý xách tay
an aisle seat|/ən aɪl siːt/|ghế cạnh lối đi (chữ s câm)
gate|/ɡeɪt/|cửa ra máy bay
delayed|/dɪˈleɪd/|bị hoãn
I have a reservation.|/aɪ hæv ə ˌrezɚˈveɪʃən/|Tôi có đặt phòng
under the name|/ˈʌndɚ ðə neɪm/|dưới tên
Is breakfast included?|/ɪz ˈbrekfəst ɪnˈkluːdɪd/|Có gồm bữa sáng không?
check out|/tʃek aʊt/|trả phòng`, `
I'd like to check in, please.|Tôi muốn làm thủ tục nhận phòng.|I'd LIKE to CHECK‿IN, please
I have a reservation under Nguyen.|Tôi có đặt phòng dưới tên Nguyễn.|I have‿a reserVAtion‿under NGUYEN
Can I get an aisle seat?|Cho tôi ghế cạnh lối đi được không?|can‿I GET‿an‿AISLE seat ↗
What time is breakfast?|Mấy giờ ăn sáng ạ?|what TIME‿is BREAKfast ↘
The air conditioner isn't working.|Máy lạnh không chạy.|the‿AIR conditioner‿ISn't WORKing
Could I get a late check-out?|Cho tôi trả phòng muộn được không?|could‿I GET‿a LATE CHECK-out ↗`, `
A|Good evening. How can I help you?|Chào buổi tối. Tôi giúp gì được ạ?
B|Hi, I'd like to check in. I have a reservation under Nguyen.|Chào, tôi muốn nhận phòng. Tôi đặt dưới tên Nguyễn.
A|Let me see. Yes, two nights. May I see your passport?|Để tôi xem. Vâng, hai đêm. Cho tôi xem hộ chiếu ạ?
B|Sure, here you go. Is breakfast included?|Đây ạ. Có gồm bữa sáng không?
A|Yes, it's from six to ten on the first floor.|Có ạ, từ sáu đến mười giờ ở tầng trệt.
B|Perfect. And what's the Wi-Fi password?|Tuyệt. Mật khẩu Wi-Fi là gì ạ?
A|It's on your key card. Enjoy your stay!|Có ghi trên thẻ phòng ạ. Chúc quý khách vui vẻ!`, `
Nhận phòng khách sạn với tên của bạn.|Hi, I'd like to check in. I have a reservation under Nguyen.
Báo lễ tân một sự cố trong phòng.|Hi, this is room 305. The shower isn't working.
Hỏi về chuyến bay bị hoãn.|Excuse me, do you know how long the delay will be?`);

lesson('directions', 'Asking the way', 'Hỏi đường và chỉ đường', 'Hỏi đường lịch sự, hiểu và chỉ đường ngắn gọn.', `
Excuse me|/ɪkˈskjuːz mi/|Xin lỗi, cho hỏi
How do I get to ...?|/haʊ də aɪ ˈɡet tə/|Tới ... đi thế nào?
go straight|/ɡoʊ streɪt/|đi thẳng
turn left|/tɝːn left/|rẽ trái
turn right|/tɝːn raɪt/|rẽ phải
at the corner|/ət ðə ˈkɔːrnɚ/|ở góc đường
across from|/əˈkrɑːs frəm/|đối diện
next to|/ˈnekst tə/|bên cạnh
two blocks|/tuː blɑːks/|hai dãy nhà
You can't miss it.|/ju kænt ˈmɪs ɪt/|Nhìn là thấy ngay`, `
Excuse me, how do I get to the station?|Xin lỗi, tới nhà ga đi thế nào ạ?|exCUSE me, HOW do‿I GET to the STAtion ↘
Is it far from here?|Có xa đây không?|is‿it FAR from HERE ↗
Go straight for two blocks, then turn left.|Đi thẳng hai dãy nhà rồi rẽ trái.|go STRAIGHT for TWO BLOCKS, then turn LEFT
It's right across from the bank.|Nó nằm ngay đối diện ngân hàng.|it's RIGHT‿aCROSS from the BANK
It's about a ten-minute walk.|Đi bộ khoảng mười phút.|it's‿about‿a TEN-minute WALK
Sorry, could you say that again?|Xin lỗi, bạn nói lại được không?|SORry, could you SAY that‿aGAIN ↗`, `
A|Excuse me, how do I get to the post office?|Xin lỗi, tới bưu điện đi thế nào ạ?
B|Go straight for two blocks, then turn right.|Đi thẳng hai dãy nhà rồi rẽ phải.
A|Two blocks, then right. Is it far?|Hai dãy, rồi rẽ phải. Có xa không ạ?
B|No, it's about a five-minute walk.|Không, đi bộ khoảng năm phút.
A|Great. Is it near the market?|Hay quá. Có gần chợ không ạ?
B|Yes, it's right across from it. You can't miss it.|Có, ngay đối diện. Nhìn là thấy ngay.
A|Thank you so much!|Cảm ơn bạn nhiều!`, `
Hỏi một người lạ đường tới nhà ga.|Excuse me, how do I get to the station?
Chỉ đường từ nhà bạn tới một quán gần đó.|Go straight for one block, then turn left. It's next to the pharmacy.
Bạn chưa nghe rõ. Nhờ người kia nói lại chậm hơn.|Sorry, could you say that again a little slower?`);

lesson('work', 'At work', 'Giao tiếp trong công việc', 'Họp, hẹn lịch, nhờ gửi tài liệu, xin thêm thời gian.', `
schedule a meeting|/ˈskedʒuːl ə ˈmiːɾɪŋ/|lên lịch họp
deadline|/ˈdedlaɪn/|hạn chót
by Friday|/baɪ ˈfraɪdeɪ/|chậm nhất là thứ sáu
follow up|/ˈfɑːloʊ ʌp/|theo sát, nhắc lại
Let me check.|/lemi ˈtʃek/|Để tôi kiểm tra
I'm working on it.|/aɪm ˈwɝːkɪŋ ɑːn ɪt/|Tôi đang làm
Could you send me ...?|/kədʒə ˈsend mi/|Bạn gửi tôi ... được không?
Does that work for you?|/dəz ðæt ˈwɝːk fɚ ju/|Vậy có tiện cho bạn không?
on the same page|/ɑːn ðə seɪm peɪdʒ/|cùng hiểu như nhau
push it back|/pʊʃ ɪt bæk/|dời lại muộn hơn`, `
Could you send me the file by Friday?|Bạn gửi tôi tệp trước thứ sáu được không?|could‿you SEND me the FILE by FRIday ↗
I'm still working on it.|Tôi vẫn đang làm.|I'm STILL WORKing‿on‿it
Can we push the meeting back to three?|Dời cuộc họp sang ba giờ được không?|can we PUSH the MEETing BACK to THREE ↗
Let me check and get back to you.|Để tôi kiểm tra rồi báo lại.|let me CHECK‿and get BACK to you
Does Tuesday morning work for you?|Sáng thứ ba có tiện cho bạn không?|does TUESday MORning WORK for you ↗
Just to make sure we're on the same page.|Để chắc là mình hiểu giống nhau.|just to MAKE SURE we're‿on the SAME PAGE`, `
A|Hi Linh, do you have a minute?|Chào Linh, bạn rảnh một phút không?
B|Sure, what's up?|Được, có gì thế?
A|How's the report coming along?|Báo cáo tới đâu rồi?
B|I'm still working on it. I'll finish it by Thursday.|Tôi vẫn đang làm. Chậm nhất thứ năm sẽ xong.
A|Great. Could you send me a draft first?|Tốt quá. Gửi tôi bản nháp trước được không?
B|No problem. Does tomorrow morning work for you?|Không vấn đề gì. Sáng mai có tiện không?
A|That works. Thanks!|Được đó. Cảm ơn!`, `
Nhờ đồng nghiệp gửi tài liệu trước thứ sáu.|Could you send me the document by Friday?
Xin dời cuộc họp sang giờ khác.|Can we push the meeting back to three?
Nói tiến độ một việc bạn đang làm.|I'm still working on it, but I'm almost done.`);

lesson('coworkers', 'Small talk with coworkers', 'Giao tiếp với đồng nghiệp', 'Nói chuyện phiếm ở chỗ làm, khen và nhờ giúp.', `
How was your weekend?|/haʊ wəz jɚ ˈwiːkend/|Cuối tuần của bạn thế nào?
give me a hand|/ˈɡɪv mi ə hænd/|giúp mình một tay
I appreciate it.|/aɪ əˈpriːʃieɪɾ ɪt/|Mình rất cảm kích
take a break|/teɪk ə breɪk/|nghỉ giải lao
grab lunch|/ɡræb lʌntʃ/|đi ăn trưa
Nice job!|/naɪs dʒɑːb/|Làm tốt lắm!
swamped|/swɑːmpt/|ngập việc
day off|/deɪ ɑːf/|ngày nghỉ
head out|/hed aʊt/|ra về, đi ra ngoài
See you tomorrow.|/ˈsiː jə təˈmɑːroʊ/|Mai gặp nhé`, `
How was your weekend?|Cuối tuần của bạn thế nào?|HOW was your WEEKend ↘
It was nice. I just stayed home and relaxed.|Vui. Mình chỉ ở nhà nghỉ ngơi.|it was NICE. I just STAYED HOME‿and reLAXED
Could you give me a hand with this?|Giúp mình việc này một tay được không?|could‿you GIVE me‿a HAND with THIS ↗
I'm swamped today.|Hôm nay mình ngập việc.|I'm SWAMPED toDAY
Do you want to grab lunch?|Đi ăn trưa không?|do you WANT to grab LUNCH ↗
I'm heading out. See you tomorrow.|Mình về đây. Mai gặp nhé.|I'm HEADing‿OUT. SEE you toMORrow`, `
A|Morning! How was your weekend?|Chào buổi sáng! Cuối tuần thế nào?
B|Too short! We went to the beach. How about yours?|Ngắn quá! Nhà mình đi biển. Còn bạn?
A|Pretty quiet. Hey, could you give me a hand later?|Khá yên ắng. Này, lát giúp mình một tay được không?
B|Sure, with what?|Được, việc gì thế?
A|The slides for Wednesday. I'm a little stuck.|Mấy trang chiếu cho thứ tư. Mình hơi bí.
B|No problem. Let's grab lunch and look at them.|Không sao. Đi ăn trưa rồi cùng xem nhé.
A|Thanks, I really appreciate it.|Cảm ơn, mình cảm kích lắm.`, `
Kể ngắn gọn cuối tuần vừa rồi của bạn.|It was nice. I visited my parents and cooked dinner with them.
Nhờ đồng nghiệp giúp một việc cụ thể.|Could you give me a hand with these slides?
Khen đồng nghiệp vừa trình bày xong.|Nice job! Your presentation was really clear.`);

lesson('foreigners', 'Talking to visitors', 'Gặp gỡ người nước ngoài', 'Bắt chuyện lịch sự, giới thiệu món ăn và nơi đẹp ở Việt Nam.', `
Is this your first time here?|/ɪz ðɪs jɚ ˈfɝːst taɪm hɪr/|Lần đầu bạn tới đây à?
How long are you staying?|/haʊ lɑːŋ ɚ jə ˈsteɪɪŋ/|Bạn ở lại bao lâu?
Have you tried ...?|/həv jə ˈtraɪd/|Bạn đã thử ... chưa?
You should check out ...|/jə ʃəd tʃek ˈaʊt/|Bạn nên ghé ...
local food|/ˈloʊkəl fuːd/|món ăn địa phương
get used to|/ɡet ˈjuːst tə/|quen với
traffic|/ˈtræfɪk/|giao thông
It's known for ...|/ɪts ˈnoʊn fɚ/|Nơi đó nổi tiếng về ...
Where are you from?|/wer ɚ jə ˈfrʌm/|Bạn từ đâu tới?
Enjoy your trip!|/ɪnˈdʒɔɪ jɚ trɪp/|Chúc chuyến đi vui vẻ!`, `
Is this your first time in Vietnam?|Lần đầu bạn tới Việt Nam à?|is THIS your FIRST TIME‿in vietNAM ↗
How do you like it so far?|Tới giờ bạn thấy thế nào?|HOW do you LIKE‿it so FAR ↘
Have you tried the street food yet?|Bạn đã thử đồ ăn đường phố chưa?|have you TRIED the STREET food YET ↗
You should check out the night market.|Bạn nên ghé chợ đêm.|you should check‿OUT the NIGHT market
My hometown is known for its coconuts.|Quê mình nổi tiếng về dừa.|my HOMEtown‿is KNOWN for‿its COconuts
You'll get used to the traffic.|Rồi bạn sẽ quen với giao thông.|you'll get USED to the TRAFfic`, `
A|Hi! Is anyone sitting here?|Chào! Chỗ này có ai ngồi chưa?
B|No, go ahead. Is this your first time in Vietnam?|Chưa, bạn ngồi đi. Lần đầu tới Việt Nam à?
A|Yes! I got here two days ago.|Đúng rồi! Mình tới hai ngày trước.
B|Welcome! How do you like it so far?|Chào mừng bạn! Tới giờ thấy sao?
A|I love it, but crossing the street is scary!|Mình thích lắm, mà qua đường thì sợ thật!
B|Ha, you'll get used to it. Just walk slowly.|Ha, rồi sẽ quen. Cứ đi chậm thôi.
A|Good to know. What should I eat tonight?|Hay quá. Tối nay mình nên ăn gì?`, `
Bắt chuyện với một du khách ngồi cạnh.|Hi! Is this your first time in Vietnam?
Giới thiệu một món ăn và vì sao nên thử.|You should try bánh mì. It's cheap and really tasty.
Nói quê bạn nổi tiếng về điều gì.|My hometown is known for its beaches.`);

lesson('life', 'Hobbies, family, weather', 'Sở thích, gia đình, thời tiết', 'Nói về cuộc sống bằng câu của chính mình.', `
I'm into ...|/aɪm ˈɪntu/|Tôi mê ...
in my spare time|/ɪn maɪ sper taɪm/|lúc rảnh rỗi
I'm a big fan of ...|/aɪm ə bɪɡ ˈfæn əv/|Tôi rất thích ...
siblings|/ˈsɪblɪŋz/|anh chị em ruột
the oldest|/ði ˈoʊldɪst/|con cả
get along with|/ɡet əˈlɑːŋ wɪð/|hòa thuận với
take after|/teɪk ˈæftɚ/|giống (bố, mẹ)
humid|/ˈhjuːmɪd/|ẩm, oi
It's pouring.|/ɪts ˈpɔːrɪŋ/|Mưa như trút
cool off|/kuːl ɑːf/|dịu mát lại`, `
I'm really into photography.|Mình rất mê chụp ảnh.|I'm REALly‿INto phoTOgraphy
I have two siblings, and I'm the oldest.|Nhà mình có ba anh chị em, mình là con cả.|I have TWO SIBlings, and‿I'm the‿OLDest
I take after my mom.|Mình giống mẹ.|I take‿AFter my MOM
What do you like to do in your free time?|Lúc rảnh bạn thích làm gì?|WHAT do you LIKE to DO‿in your FREE time ↘
It's so hot and humid today.|Hôm nay nóng và oi quá.|it's SO HOT‿and HUmid toDAY
It looks like it's going to rain.|Có vẻ sắp mưa.|it LOOKS like‿it's GOing to RAIN`, `
A|It's so humid today!|Hôm nay oi quá!
B|I know. I hope it rains and cools off a little.|Ừ. Mong mưa cho dịu bớt.
A|So, what do you do in your free time?|Lúc rảnh bạn hay làm gì?
B|I'm really into cooking. My mom taught me.|Mình mê nấu ăn lắm. Mẹ dạy mình.
A|That's nice. Do you have a big family?|Hay quá. Nhà bạn đông người không?
B|I have two younger brothers. We get along well.|Mình có hai em trai. Chị em hòa thuận lắm.
A|Lucky you! My sister and I fight all the time.|Sướng nhé! Mình với em gái cãi nhau suốt.`, `
Nói về một sở thích và bạn bắt đầu từ khi nào.|I'm really into gardening. I started two years ago.
Giới thiệu gia đình bạn trong hai câu.|I have one sister. She's older than me, and we get along well.
Nói về thời tiết hôm nay ở chỗ bạn.|It's hot and humid today, but it looks like it's going to rain.`);

/* PHÁT ÂM: bốn cấp. end: down/up là hướng giọng cuối câu. tip: điểm cần tự nghe lại */
const sound = (level, name, vi, how, items, pairs) => CONTENT.sounds.push({
  level, name, vi, how,
  items: rows(items, ['en', 'ipa', 'say', 'end', 'tip']).map(x => ({ ...x, tip: x.tip.split(';').map(t => t.trim()) })),
  pairs: (pairs || '').split(',').filter(Boolean).map(p => p.trim().split('/'))
});
sound(1, '/θ/ và /ð/', 'think, this', 'Đặt đầu lưỡi chạm nhẹ giữa hai hàm răng rồi thổi hơi. Người Việt hay đọc /θ/ thành "th" trong "thầy" và /ð/ thành "d" hoặc "đ".', `
think|/θɪŋk/|THINK|down|Lưỡi ló ra giữa hai răng ở /θ/;Nghe được /k/ cuối
three|/θriː/|THREE|down|/θ/ trượt thẳng sang /r/, không chèn "ơ"
this|/ðɪs/|THIS|down|/ð/ rung cổ họng, lưỡi giữa răng;Nghe được /s/ cuối
mother|/ˈmʌðɚ/|MOther|down|/ð/ ở giữa, không thành "đ";Cong lưỡi ở /ɚ/ cuối
I think that's the third one.|/aɪ θɪŋk ðæts ðə θɝːd wʌn/|I THINK that's the THIRD one|down|Bốn lần lưỡi giữa răng: think, that's, the, third`, 'think/sink,three/tree,they/day,thank/tank');
sound(1, 'Âm cuối', 'rice, bed, like', 'Tiếng Việt khép miệng ở cuối từ, tiếng Anh thì phải nghe thấy âm cuối. Đọc thiếu âm cuối là lỗi dễ gây hiểu nhầm nhất.', `
rice|/raɪs/|RICE|down|Kéo hơi /s/ ở cuối
bed|/bed/|BED|down|Âm e dài hơn trong "bet";Khép bằng /d/
likes|/laɪks/|LIKES|down|Nghe đủ /k/ rồi /s/
worked|/wɝːkt/|WORKED|down|Đuôi -ed đọc /t/, không đọc "éc đờ"
He missed the last bus.|/hi mɪst ðə læst bʌs/|he MISSED the LAST BUS|down|/st/ trong missed và last;/s/ cuối trong bus`, 'rice/ride,bet/bed,light/like,wife/wise');
sound(1, '/iː/ và /ɪ/', 'sheep, ship', '/iː/ kéo dài, môi cười. /ɪ/ ngắn, miệng thả lỏng, gần giữa "i" và "ê".', `
sheep|/ʃiːp/|SHEEP|down|Kéo dài, môi bè sang hai bên;Khép môi ở /p/
ship|/ʃɪp/|SHIP|down|Ngắn, miệng thả lỏng
leave|/liːv/|LEAVE|down|Âm dài;/v/ cuối có rung
live|/lɪv/|LIVE|down|Âm ngắn;/v/ cuối có rung
Please sit in this seat.|/pliːz sɪt ɪn ðɪs siːt/|PLEASE SIT‿in this SEAT|down|sit ngắn, seat dài;Nối sit‿in`, 'sheep/ship,leave/live,seat/sit,feel/fill');
sound(1, '/ʃ/ /s/ /tʃ/', 'she, see, cheese', '/ʃ/ chu môi, thổi hơi dài. /s/ môi bè. /tʃ/ bật hơi mạnh, khác "ch" tiếng Việt.', `
she|/ʃiː/|SHE|down|Chu môi, hơi dài
shop|/ʃɑːp/|SHOP|down|/ʃ/ không thành /s/;Khép môi ở /p/
cheese|/tʃiːz/|CHEESE|down|/tʃ/ bật hơi;/z/ cuối có rung
watch|/wɑːtʃ/|WATCH|down|Nghe được /tʃ/ ở cuối
She sells fresh fish.|/ʃi selz freʃ fɪʃ/|she SELLS FRESH FISH|down|Đổi nhanh /ʃ/ sang /s/;/ʃ/ cuối trong fresh, fish`, 'she/see,ship/chip,wash/watch,shoes/choose');
sound(1, '/r/ và /l/', 'right, light', '/r/ Mỹ: cong lưỡi lên, không chạm gì, môi hơi tròn. /l/: đầu lưỡi chạm sau răng trên, giữ cả khi ở cuối từ.', `
right|/raɪt/|RIGHT|down|Cong lưỡi, không rung như "r" tiếng Việt
light|/laɪt/|LIGHT|down|Đầu lưỡi chạm sau răng trên
girl|/ɡɝːl/|GIRL|down|Có cả /r/ lẫn /l/ cuối
world|/wɝːld/|WORLD|down|/r/, /l/, /d/ đi liền nhau
I really like this world.|/aɪ ˈrɪli laɪk ðɪs wɝːld/|I REALly like this WORLD|down|/r/ đầu và /l/ giữa trong really;/ld/ cuối trong world`, 'right/light,road/load,rice/lice,correct/collect');
sound(2, 'Trọng âm từ', 'PHOto, phoTOgraphy', 'Âm tiết được nhấn đọc dài hơn, to hơn, cao hơn. Các âm còn lại đọc lướt thành /ə/.', `
comfortable|/ˈkʌmftɚbəl/|COMF-ter-ble|down|Chỉ ba âm tiết, nhấn đầu
vegetable|/ˈvedʒtəbəl/|VEJ-tuh-ble|down|Ba âm tiết, nhấn đầu
hotel|/hoʊˈtel/|ho-TEL|down|Nhấn âm thứ hai;/l/ cuối
photography|/fəˈtɑːɡrəfi/|phuh-TOG-ruh-phy|down|Nhấn âm thứ hai;Âm đầu lướt thành /ə/
interesting|/ˈɪntrəstɪŋ/|IN-truh-sting|down|Ba âm tiết, nhấn đầu
develop|/dɪˈveləp/|di-VEL-up|down|Nhấn âm thứ hai;Khép môi ở /p/`, '');
sound(2, 'T mềm kiểu Mỹ', 'water, better', 'Chữ t nằm giữa hai nguyên âm, đứng sau âm nhấn, được đọc nhanh gần như "đ" nhẹ: /ɾ/.', `
water|/ˈwɑːɾɚ/|WAH-der|down|T mềm;Cong lưỡi ở cuối
better|/ˈbeɾɚ/|BEH-der|down|T mềm
a lot of|/ə ˈlɑːɾ əv/|a-LAH-dəv|down|Nối lot‿of bằng T mềm
Saturday|/ˈsæɾɚdeɪ/|SA-der-day|down|T mềm;Nhấn đầu
Get a bottle of water.|/ˈɡeɾ ə ˈbɑːɾəl əv ˈwɑːɾɚ/|GET‿a BOTtle‿of WAter|down|Ba chữ T mềm: get a, bottle, water`, '');
sound(3, 'Nối phụ âm với nguyên âm', 'pick it up', 'Từ trước kết thúc bằng phụ âm, từ sau bắt đầu bằng nguyên âm thì đọc dính lại như một từ.', `
Pick it up.|/pɪk ɪɾ ʌp/|PICK‿it‿UP|down|Đọc liền thành pi-ki-dup;Khép môi ở /p/
Turn it off.|/tɝːn ɪɾ ɑːf/|TURN‿it‿OFF|down|Nối turn‿it‿off;/f/ cuối
I've got an idea.|/aɪv ɡɑːɾ ən aɪˈdiːə/|I've GOT‿an‿iDEa|down|Nối got‿an‿idea;Nhấn âm hai của idea
Can I have a cup of tea?|/kən aɪ hæv ə kʌp əv tiː/|can‿I HAVE‿a CUP‿of TEA|up|can đọc lướt /kən/;Nối cup‿of;Lên giọng cuối câu
What are you doing tonight?|/ˈwʌɾ ɚ jə ˈduːɪŋ təˈnaɪt/|WHAT‿are you DOing toNIGHT|down|Nối what‿are;Xuống giọng vì là câu hỏi Wh-`, '');
sound(3, 'Từ đọc lướt', 'to, for, of, and', 'Từ chức năng đọc nhẹ và nhanh, từ mang nghĩa đọc rõ. Đó là nhịp điệu của tiếng Anh.', `
I want to go home.|/aɪ ˈwɑːntə ɡoʊ hoʊm/|I WANT to GO HOME|down|want to gần thành "wanna";Khép môi ở /m/
Fish and chips.|/fɪʃ ən tʃɪps/|FISH‿and CHIPS|down|and chỉ còn /ən/;/ps/ cuối
I'm going to call you back.|/aɪm ˈɡʌnə kɑːl jə bæk/|I'm GOing to CALL you BACK|down|going to gần thành "gonna";/k/ cuối
This is for you and your family.|/ðɪs ɪz fɚ ˈjuː ən jɚ ˈfæmli/|THIS‿is for YOU‿and your FAMily|down|for, and, your đọc lướt;Nối this‿is`, '');
sound(4, 'Lên giọng, xuống giọng', 'Are you OK? / What\'s wrong?', 'Câu hỏi yes/no thường lên giọng ở cuối. Câu hỏi bắt đầu bằng What, Where, How và câu kể thường xuống giọng.', `
Are you ready?|/ɚ jə ˈredi/|are you READy ↗|up|Lên giọng ở ready
Where do you live?|/wer də jə ˈlɪv/|WHERE do you LIVE ↘|down|Xuống giọng ở live;/v/ cuối có rung
Do you want some coffee?|/də jə ˈwɑːnt səm ˈkɑːfi/|do you WANT some COFfee ↗|up|Lên giọng ở coffee;some đọc lướt
I had a great time last night.|/aɪ hæd ə ˈɡreɪt taɪm læst ˈnaɪt/|I HAD‿a GREAT TIME last NIGHT ↘|down|Nhấn great;Xuống giọng cuối câu
Really? That's amazing!|/ˈrɪli ðæts əˈmeɪzɪŋ/|REALly ↗ that's‿aMAZing ↘|down|Lên ở Really, xuống ở amazing`, '');
sound(4, 'Nhấn để đổi ý', 'I didn\'t say that', 'Cùng một câu, nhấn từ nào thì ý nằm ở từ đó.', `
I didn't SAY that.|/aɪ ˈdɪdnt ˈseɪ ðæt/|I didn't SAY that|down|Nhấn say: mình không nói ra, có thể chỉ nghĩ
I didn't say THAT.|/aɪ ˈdɪdnt seɪ ˈðæt/|I didn't say THAT|down|Nhấn that: mình nói điều khác
I want the BLUE one.|/aɪ ˈwɑːnt ðə ˈbluː wʌn/|I want the BLUE one|down|Nhấn blue để phân biệt màu
SHE called me, not him.|/ˈʃiː ˈkɑːld mi nɑːt ˈhɪm/|SHE called me, not HIM|down|Nhấn she và him`, '');

/* CÁCH NÓI BẢN XỨ: yes = nên dùng khi, no = không nên dùng khi */
const pack = (title, exprs, phrases, idioms, shorts, tone) => CONTENT.packs.push({
  title, exprs: rows(exprs, ['en', 'vi', 'yes', 'no']), phrases: rows(phrases, ['en', 'vi', 'yes', 'no']),
  idioms: rows(idioms, ['en', 'vi', 'yes', 'no']), shorts: rows(shorts, ['full', 'en', 'vi']), tone: rows(tone, ['formal', 'en', 'vi'])
});
pack('Chào hỏi và phản hồi nhanh', `
How are you doing?|Bạn dạo này thế nào?|Chào gần như bất cứ ai, kể cả người mới gặp.|Đừng trả lời dài dòng về bệnh tật với người lạ, đây chủ yếu là câu chào.
What's up?|Có gì mới không?|Với bạn bè, đồng nghiệp thân.|Không dùng với khách hàng, cấp trên mới gặp, trong thư trang trọng.
Sounds good!|Nghe hay đấy, được đó!|Đồng ý với kế hoạch, giờ hẹn.|Không dùng để đáp lại tin buồn.
No worries!|Không sao đâu!|Khi ai đó xin lỗi chuyện nhỏ hoặc cảm ơn bạn.|Chuyện nghiêm trọng thì nói "I understand" sẽ hợp hơn.
I'll get back to you.|Tôi sẽ phản hồi lại bạn.|Khi cần thời gian kiểm tra, rất hợp trong công việc.|Đừng nói rồi bỏ quên, người nghe sẽ chờ thật.`, `
by the way|nhân tiện|Chuyển sang chuyện khác.|Không mở đầu cuộc trò chuyện bằng cụm này.
It depends.|Còn tùy.|Khi câu trả lời không cố định, nên nói thêm "on the weather".|Nói trống không dễ nghe như né tránh.
Never mind.|Thôi, bỏ qua đi.|Khi không cần nữa hoặc không muốn nhắc lại.|Giọng gắt sẽ nghe như đang giận.
That makes sense.|Hợp lý đấy, hiểu rồi.|Khi nghe giải thích và đã hiểu.|Không dùng khi bạn thật ra chưa hiểu.
I'm not sure.|Mình không chắc.|Lịch sự hơn "I don't know".|Khi biết chắc thì nói thẳng.`, `
a piece of cake|dễ như ăn bánh|Nói việc rất dễ, thân mật.|Đừng nói khi người khác đang vất vả với việc đó.
hit the road|lên đường, ra về|Khi chuẩn bị đi, với bạn bè.|Không dùng trong thư công việc.
call it a day|hôm nay làm đến đây thôi|Kết thúc buổi làm việc, học nhóm.|Không có nghĩa là "gọi điện trong ngày".`, `
going to|gonna|I'm gonna go. Chỉ dùng khi nói, không viết trong thư công việc.
want to|wanna|Do you wanna come? Không dùng sau he, she, it.
let me|lemme|Lemme see. Rất thân mật.
don't know|dunno|I dunno. Chỉ với người thân quen.`, `
I would like to request a day off.|Can I take a day off?|Xin nghỉ: câu trước cho đơn từ, câu sau khi nói với sếp thân.
I apologize for the delay.|Sorry for the wait.|Xin lỗi vì chậm.
Could you please assist me?|Can you help me out?|Nhờ giúp đỡ.`);
pack('Cảm xúc và ý kiến', `
I feel you.|Mình hiểu cảm giác của bạn.|Bạn bè than mệt, than bận.|Không dùng trong tình huống trang trọng.
That's a bummer.|Chán thật, tiếc quá.|Tin không vui nhưng nhẹ, như lỡ chuyến đi.|Không dùng khi có người mất hoặc bệnh nặng.
Good for you!|Mừng cho bạn!|Khi ai đó đạt được điều tốt, giọng vui.|Giọng đều đều dễ nghe như mỉa mai.
I'm good, thanks.|Thôi, mình không cần, cảm ơn.|Từ chối lịch sự khi được mời thêm.|Đừng nói khi bạn muốn nhận.
It's up to you.|Tùy bạn.|Nhường quyền chọn cho người kia.|Nói hoài sẽ thấy như bạn không quan tâm.`, `
to be honest|thật lòng mà nói|Trước một ý kiến thẳng.|Đừng lặp lại ở mỗi câu.
I can't wait!|Mình háo hức quá!|Mong chờ điều vui.|Không có nghĩa là mất kiên nhẫn.
It's no big deal.|Không có gì to tát.|Làm nhẹ chuyện của chính bạn.|Đừng nói về chuyện người khác đang buồn.
You're right.|Bạn nói đúng.|Đồng ý với ý kiến.|Đừng nói "You have right".
What a day!|Một ngày thật là!|Than hoặc vui sau ngày dài.|Cần thêm ngữ điệu để người nghe hiểu ý.`, `
on cloud nine|sướng như lên mây|Khi rất vui.|Ít dùng trong văn viết trang trọng.
under the weather|không khỏe|Mệt nhẹ, cảm.|Không dùng cho bệnh nặng.
once in a blue moon|năm thì mười họa|Việc rất hiếm xảy ra.|Đừng dùng với lịch cố định.`, `
kind of|kinda|I'm kinda tired. Nghĩa là "hơi hơi".
got to|gotta|I gotta go. Mình phải đi đây.
should have|should've|I should've called. Không viết "should of".
give me|gimme|Gimme a second. Rất thân mật.`, `
I'm afraid I disagree.|I don't really think so.|Không đồng ý.
I am very pleased with the result.|I'm really happy with it.|Hài lòng.
That is unfortunate.|That's too bad.|Chia sẻ tin không vui.`);

const scene = (id, vi, ai, you, goal, open) => CONTENT.scenes.push({ id, vi, ai, you, goal, open });
scene('restaurant', 'Gọi món ở nhà hàng', 'a friendly server at an American diner', 'Bạn là khách', 'Gọi món, hỏi một chi tiết về món ăn, xin hóa đơn.', "Hi there, welcome in! Just one today?");
scene('hotel', 'Nhận phòng khách sạn', 'a hotel front desk clerk', 'Bạn là khách du lịch', 'Nhận phòng, hỏi bữa sáng, báo một sự cố.', "Good evening! Checking in?");
scene('first-meet', 'Gặp một người Mỹ lần đầu', 'Jake, an easygoing American traveler sitting next to the learner in a Saigon cafe', 'Bạn là người Việt ở quán cà phê', 'Làm quen, hỏi chuyện, gợi ý một nơi nên đi.', "Hey, is it okay if I sit here? It's pretty full today.");
scene('meeting', 'Họp quốc tế', 'Karen, a project manager leading a short online meeting', 'Bạn là thành viên nhóm', 'Báo tiến độ, nêu một khó khăn, chốt hạn.', "Hi, thanks for joining. Can you give us a quick update on your part?");
scene('friend', 'Tám chuyện với bạn nước ngoài', "Emma, the learner's American friend calling after a long time", 'Bạn là bạn của Emma', 'Hỏi thăm, kể chuyện gần đây, hẹn gặp.', "Hey, you! It's been forever. What have you been up to?");
scene('airport', 'Làm thủ tục ở sân bay', 'an airline check-in agent', 'Bạn là hành khách', 'Gửi hành lý, xin ghế, hỏi cửa ra máy bay.', "Hi, where are you flying to today?");
scene('store', 'Đổi trả ở cửa hàng', 'a clothing store employee', 'Bạn là khách muốn đổi đồ', 'Nói lý do, xin đổi cỡ, hỏi chính sách.', "Hi, how can I help you today?");
scene('doctor', 'Đi khám bệnh', 'a receptionist and nurse at a clinic, who only asks questions and never gives medical advice', 'Bạn là người đi khám', 'Mô tả triệu chứng, nói bị từ bao giờ, hẹn giờ.', "Good morning. What brings you in today?");
CONTENT.topics = ['Một ngày của tôi', 'Món ăn yêu thích', 'Công việc', 'Gia đình', 'Kế hoạch cuối tuần', 'Du lịch', 'Phim và âm nhạc', 'Học tiếng Anh'];
}
