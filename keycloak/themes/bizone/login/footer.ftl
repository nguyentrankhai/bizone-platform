<#-- Override point provided by Keycloak for custom login content (see keycloak.v2/login/footer.ftl).
     Child themes only change theme.properties (bzBrandPanel, bzReceiptRows) and messages. -->
<#macro content>
  <p class="bz-legal">© ${.now?string("yyyy")} BizOne</p>

  <#if (properties.bzBrandPanel!"true") == "true">
    <div class="bz-panel">
      <#-- Illustration only: hidden from assistive technology. -->
      <div class="bz-receipt-slot" aria-hidden="true">
        <div class="bz-receipt">
          <div class="bz-receipt__title">${msg("bzReceiptTitle")}</div>
          <div class="bz-receipt__note">${msg("bzReceiptNote")}</div>
          <div class="bz-receipt__rows">
            <#list properties.bzReceiptRows?split(" ") as row>
              <div class="bz-receipt__row">
                <span>${msg("bzRow." + row)}</span><span>${msg("bzRow." + row + ".amount")}</span>
              </div>
            </#list>
          </div>
          <div class="bz-receipt__total">
            <span>${msg("bzReceiptTotal")}</span><span>${msg("bzReceiptTotalAmount")}</span>
          </div>
          <div class="bz-receipt__status">${msg("bzReceiptStatus")}</div>
        </div>
      </div>
      <div class="bz-panel__copy">
        <p class="bz-panel__headline">${msg("bzHeadline1")}<br>${msg("bzHeadline2")}</p>
        <p class="bz-panel__tagline">${msg("bzTagline")}</p>
      </div>
    </div>
  </#if>
</#macro>
