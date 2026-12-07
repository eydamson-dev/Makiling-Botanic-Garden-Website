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
PASS E6a events [["plant_view",{"plant_id":"9","plant_name":"Red Jade Vine","source":"map"}],["plant_view",{"plant_id":"8","plant_name":"Waling-Waling Orchid","source":"map"}]]
PASS E6a collect: plant_view
PASS E6b events [["plant_view",{"plant_id":"18","plant_name":"Akapulko","source":"species"}]]
PASS E6b collect: plant_view
PASS E6c events [["plant_view",{"plant_id":"18","plant_name":"Akapulko","source":"species"}]]
PASS E6c order dataLayer config=2 plant_view=3
PASS E6c collect: plant_view
PASS E7a events [["model_view",{"plant_id":"9","surface":"map_preview"}]]
PASS E7a collect: model_view
PASS E7b events [["model_view",{"plant_id":"10","surface":"plant_popup"}]]
PASS E7b collect: model_view
PASS E8 route model requests answered 404: 1
PASS E8 events [["model_error",{"plant_id":"10","surface":"plant_popup"}]]
PASS E8 collect: model_error
PASS E9 events [["search",{"search_term":"fern"}],["search",{"search_term":"jade vine"}],["search",{"search_term":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}]]
PASS E9 collect: search
PASS E10 events [["species_filter",{"area":"3D plant models"}],["species_filter",{"area":"Entrance/ Ticket booth"}],["species_filter",{"area":"All"}]]
PASS E10 collect: species_filter
PASS E11 events [["species_sort",{"sort":"name-desc"}]]
PASS E11 collect: species_sort
summary (on): 38 PASS, 0 FAIL, 0 INFO
