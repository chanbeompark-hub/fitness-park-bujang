import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

export function SiteFooter() {
  const [isPrivacyOpen, setPrivacyOpen] = useState(false)
  const privacyTriggerRef = useRef<HTMLButtonElement>(null)
  const privacyDialogRef = useRef<HTMLElement>(null)

  function trapDialogFocus(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Tab' || !privacyDialogRef.current) return
    const focusable = Array.from(privacyDialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ))
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  useEffect(() => {
    if (!isPrivacyOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setPrivacyOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = previousOverflow
      privacyTriggerRef.current?.focus()
    }
  }, [isPrivacyOpen])

  return (
    <>
      <footer className="site-footer">
        <a className="brand" href="#top">박부장<span>.</span></a>
        <p>Fitness Business Operator · FITNESS GROWTH OS</p>
        <a href="mailto:pcbpcb1990@gmail.com">pcbpcb1990@gmail.com</a>
        <button ref={privacyTriggerRef} type="button" onClick={() => setPrivacyOpen(true)}>개인정보 처리방침</button>
        <small>© 2026 박부장. All rights reserved.</small>
      </footer>

      {isPrivacyOpen && (
        <div className="privacy-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setPrivacyOpen(false)
        }}>
          <section ref={privacyDialogRef} className="privacy-modal" role="dialog" aria-modal="true" aria-labelledby="privacy-policy-title" onKeyDown={trapDialogFocus}>
            <button autoFocus className="privacy-close" type="button" aria-label="처리방침 닫기" onClick={() => setPrivacyOpen(false)}><X /></button>
            <p className="eyebrow blue">PRIVACY POLICY</p>
            <h2 id="privacy-policy-title">개인정보 처리방침</h2>
            <p className="policy-date">시행일: 2026년 8월 20일</p>
            <div className="policy-copy">
              <h3>1. 개인정보의 처리자와 목적</h3>
              <p>박부장은 성장 진단 결과 저장, 상담 연결 및 문의 대응을 위해 필요한 범위에서 개인정보를 처리합니다. 기본 진단 결과는 개인정보를 입력하지 않아도 확인할 수 있습니다.</p>
              <h3>2. 수집 항목과 방법</h3>
              <p>이름, 연락처, 고객 유형, 진단 응답, 총점·영역별 점수 및 동의 기록을 진단 결과 저장 양식을 통해 수집합니다. 반복 요청 남용 방지를 위해 IP 주소와 브라우저 정보를 복원할 수 없게 해시한 요청 지문을 자동 생성하며 최대 2일 후 삭제합니다.</p>
              <h3>3. 보유 및 이용기간</h3>
              <p>수집일로부터 1년간 보관한 뒤 지체 없이 파기합니다. 관련 법령에 따라 별도 보존이 필요한 경우에는 해당 기간만 분리 보관합니다.</p>
              <h3>4. 동의 거부와 선택 동의</h3>
              <p>수집·이용 동의를 거부할 수 있으며, 이 경우 DB 저장과 상담 연결만 제한됩니다. 교육·프로그램 안내를 위한 마케팅 수신 동의는 별도 선택 사항이며 기본값은 동의하지 않음입니다.</p>
              <h3>5. 정보주체의 권리와 문의</h3>
              <p>본인 정보의 열람·정정·삭제·처리정지를 요청할 수 있습니다. 개인정보 관련 요청은 <a href="mailto:pcbpcb1990@gmail.com">pcbpcb1990@gmail.com</a>으로 보내주세요.</p>
              <h3>6. 안전성 확보 조치</h3>
              <p>전송 구간 암호화, 서버 측 입력 검증, 최소 권한 데이터 접근, 보유기간 만료 데이터 자동 삭제를 적용합니다.</p>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
