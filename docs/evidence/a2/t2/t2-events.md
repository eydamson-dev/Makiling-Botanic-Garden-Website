PASS E0a events=0 dataLayer=undefined/undefined tracking=0
PASS E0b events=0 dataLayer=undefined/undefined tracking=0
PASS E1a events [["book_now_click",{"destination":"faq"}]]
PASS E1a collect: book_now_click
PASS E2a events [["contact_click",{"method":"phone"}],["contact_click",{"method":"facebook"}],["contact_click",{"method":"email"}]]
PASS E2a collect: contact_click
PASS E2b events [["contact_click",{"method":"facebook"}],["contact_click",{"method":"email"}]]
PASS E2b collect: contact_click
PASS E3 events [["faq_open",{"question":"Do I need to book in advance?"}],["faq_open",{"question":"How much is the entrance fee?"}]]
PASS E3 collect: faq_open
PASS E4 hover marker 2 card open on hover: true
PASS E4 hover events []
PASS E4 events [["map_place_select",{"place_name":"Entrance/ Ticket booth","place_number":1}],["map_place_select",{"place_name":"MBG Offices","place_number":2}]]
PASS E4 collect: map_place_select
PASS E5a events [["map_3d_unavailable",{"reason":"no_webgl2"}]]
PASS E5a collect: map_3d_unavailable
PASS E5b events [["map_3d_unavailable",{"reason":"scene_error"}]]
PASS E5b collect: map_3d_unavailable
summary (on): 18 PASS, 0 FAIL, 0 INFO
PASS E1b .nav__cta target=_blank
PASS E1b events [["book_now_click",{"destination":"external"}]]
PASS E1b collect: book_now_click
summary (booking): 3 PASS, 0 FAIL, 0 INFO
PASS E0c events=0 dataLayer=undefined/undefined tracking=0
summary (off): 1 PASS, 0 FAIL, 0 INFO
