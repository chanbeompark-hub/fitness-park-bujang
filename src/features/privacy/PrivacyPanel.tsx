type PrivacyPanelProps = {
  requiredConsent: boolean
  marketingConsent: boolean
  onRequiredConsentChange: (checked: boolean) => void
  onMarketingConsentChange: (checked: boolean) => void
}

export function PrivacyPanel({
  requiredConsent,
  marketingConsent,
  onRequiredConsentChange,
  onMarketingConsentChange,
}: PrivacyPanelProps) {
  return (
    <section className="privacy-panel" aria-labelledby="privacy-consent-title">
      <h4 id="privacy-consent-title">개인정보 수집·이용 동의</h4>
      <div className="privacy-summary">
        <dl>
          <div><dt>처리자</dt><dd>박부장</dd></div>
          <div><dt>목적</dt><dd>개인별 진단 결과 저장, 상담 연결, 문의 대응</dd></div>
          <div><dt>항목</dt><dd>이름, 연락처, 고객 유형, 진단 응답과 점수</dd></div>
          <div><dt>자동수집</dt><dd>남용 방지용 접속 요청 지문 해시(최대 2일)</dd></div>
          <div><dt>보유기간</dt><dd>수집일로부터 1년</dd></div>
        </dl>
        <p>동의를 거부할 수 있습니다. 거부 시 DB 저장과 상담 연결은 제공되지 않지만 기본 진단 결과는 확인할 수 있습니다.</p>
      </div>
      <label className="consent-row">
        <input
          type="checkbox"
          checked={requiredConsent}
          onChange={(event) => onRequiredConsentChange(event.target.checked)}
        />
        <span><b>[필수]</b> 개인정보 수집·이용에 동의합니다.</span>
      </label>
      <label className="consent-row">
        <input
          type="checkbox"
          checked={marketingConsent}
          onChange={(event) => onMarketingConsentChange(event.target.checked)}
        />
        <span><b>[선택]</b> 전화·문자를 통한 교육 및 프로그램 안내에 동의합니다.</span>
      </label>
      <p className="privacy-contact">열람·정정·삭제 요청: <a href="mailto:pcbpcb1990@gmail.com">pcbpcb1990@gmail.com</a></p>
    </section>
  )
}
