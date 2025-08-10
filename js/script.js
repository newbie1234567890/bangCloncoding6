$(function(){
    $('.animate').scrolla({
        moblie: true,
        once:false
    })
});

$(function(){
    Splitting();
});

/*a 클릭시 위로 튕김현상제거*/
$(document).on('click','a[href="#"]', function(e){
    e.preventDefualt();
})

$(window).on('scroll resize',function(){
    scrollTop = $(document).scrollTop()
    fixHeader()
    fix();
    fixList();


    function fixHeader(){
        if(scrollTop>80){
            $('header').addClass('on');
        }else{
            $('header').removeClass('on')
        }
    }

    function fix(){
        if(scrollTop>1250){ $('.fix .text').addClass('on')}
        else{$('.fix .text').removeClass('on')}
        if(scrollTop>2700){$('.fix .text').removeClass('on')}
    }

    function fixList(){
        if(scrollTop > 1250) {
            $('.approach .inner .list li a').removeClass('on');
            $('.approach .inner .list li:eq(0) a').addClass('on');
        }
        if(scrollTop > 1650) {
            $('.approach .inner .list li a').removeClass('on');
            $('.approach .inner .list li:eq(1) a').addClass('on');
        }
        if(scrollTop > 2050) {
            $('.approach .inner .list li a').removeClass('on');
            $('.approach .inner .list li:eq(2) a').addClass('on');
        }
        if(scrollTop > 2550) {
            $('.approach .inner .list li a').removeClass('on');
            $('.approach .inner .list li:eq(3) a').addClass('on');
        }
    }

})

$(function (){
    $('.gnbBtn').on('click',function(){
        $('nav.gnb').toggleClass('on');
    })
});
