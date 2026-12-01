import { BLOG_URL } from '../lib/contact';
import { ContactInfo } from './ContactInfo';

export function ContactSection() {
  return (
    <>
    <section className="contact section" id="contact">
      <p className="eyebrow">EDUCATION INQUIRY</p><h2>우리 기관에 맞는<br />AI 교육을 함께 설계해보세요.</h2><p>대상, 인원, 희망 일정과 교육 목표를 알려주시면<br />목적에 맞는 프로그램을 제안드립니다.</p>
      <ContactInfo />
      <a className="contact-blog" href={BLOG_URL} target="_blank" rel="noopener noreferrer" aria-label="강의 블로그 보기 (새 창)">강의 블로그 보기 <span aria-hidden="true">↗</span></a>
    </section>
    <div id="contact-popover" className="contact-popover" popover="auto" role="dialog" aria-labelledby="contact-popover-title">
      <h2 id="contact-popover-title">교육 문의</h2>
      <p>기관명, 대상, 인원, 희망 일정, 교육 목표를 알려주세요.</p>
      <ContactInfo />
      <button type="button" className="button button-primary" popoverTarget="contact-popover" popoverTargetAction="hide">닫기</button>
    </div>
    </>
  );
}
