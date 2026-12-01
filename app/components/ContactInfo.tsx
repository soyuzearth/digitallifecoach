import { EMAIL, KAKAO_URL, PHONE, PHONE_HREF } from '../lib/contact';

// 메일 프로그램을 열지 않고 연락처를 글자로 보여준다.
export function ContactInfo() {
  return (
    <dl className="contact-info">
      <div><dt>이메일</dt><dd className="contact-email">{EMAIL}</dd></div>
      <div><dt>전화</dt><dd><a href={PHONE_HREF}>{PHONE}</a></dd></div>
      <div><dt>카카오톡 오픈채팅</dt><dd><a href={KAKAO_URL} target="_blank" rel="noopener noreferrer" aria-label="카카오톡 오픈채팅 열기 (새 창)">{KAKAO_URL.replace('https://', '')} <span aria-hidden="true">↗</span></a></dd></div>
    </dl>
  );
}
