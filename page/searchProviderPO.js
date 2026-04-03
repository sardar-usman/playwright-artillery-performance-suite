const { test, expect } = require('@playwright/test');

class SearchPage {
  constructor(page) {
    this.page = page;
    this.providerHospitalAffiliationLabelSelector = 'div.MuiTypography-h6:contains("Hospital  Affiliations")';
    this.providerEducationLabelSelector = 'div.MuiTypography-h6:contains("Education")';
    this.providerTagLabelSelector = 'p.MuiTypography-root:contains("Tags:")';
    this.providerContactLabelSelector = 'p.MuiTypography-root:contains("Contact Information:")';
    this.providerPhoneLabelSelector = 'p.MuiTypography-root:contains("Phone:")';
    this.providerEmailLabelSelector = 'p.MuiTypography-root:contains("Email:")';
    this.providerPublicationLabelSelector = '.stats_container p.MuiTypography-root:contains("Publications")';
    this.providerClinicalTrialsLabelSelector = '.stats_container p.MuiTypography-root:contains("Clinical Trials")';
    this.providerTotalPaymentLabelSelector = '.stats_container p.MuiTypography-root:contains("Total Payments")';
    this.providerNumberOfPaymentsLabelSelector = '.stats_container p.MuiTypography-root:contains("# of Payments")';
    this.providerAISuperChargeButtonSelector = 'button:contains("AI Supercharge")';
    this.providerAddToListButtonSelector = 'button:contains("Add to List")';
    this.providerExportToPdfButtonSelector = 'button:contains("Export to PDF")';
    this.providerInteractionTimelineButtonSelector = 'button:contains("Interaction Timeline")';
    this.providerIncorrectInfoReportButtonSelector = 'button:contains("Is this information wrong?")';

    this.providerImgSelector = '.MuiGrid-spacing-xs-1 img';
    this.providerNameSelector = '.MuiPaper-elevation.MuiCard-root h6:eq(0)';
    this.providerSpecialtySelector = 'p.MuiTypography-root.MuiTypography-body1.css-9l3uo3:eq(0)';
    this.providerSkillsSelector = 'p.MuiTypography-body1:eq(0)';
    this.providerLocationSelector = 'p.MuiTypography-body1:eq(1)';
    this.providerHospitalAffiliationSelector = '.MuiGrid-grid-sm-6:contains("Hospital  Affiliations") li p';
    this.providerEducationSelector = '.MuiGrid-grid-sm-6:contains("Education") li p';
    this.providerPhoneSelector = '.MuiTypography-root:contains("Phone:"):eq(0)';
    this.providerEmailSelector = '.MuiTypography-root:contains("Email:"):eq(0)';
    this.providerTagSelector = '.MuiStack-root .MuiGrid-spacing-xs-1:contains("Tags:"):eq(1)';
    this.providerPublicationCountSelector = 'p.MuiTypography-body1:contains("Publications")';
    this.providerClinicalTrialsCountSelector = 'p.MuiTypography-body1:contains("Clinical Trials")';
    this.providerTotalPaymentCountSelector = 'p.MuiTypography-body1:contains("Total Payments")';
    this.providerNumberOfPaymentsSelector = 'p.MuiTypography-body1:contains("# of Payments")';

    this.overviewProfileTabSelector = '.profile_tab_container button:text("Overview")';
    this.publicationsProfileTabSelector = '.profile_tab_container button:has-text("Publications")';
    this.clinicalTrialsProfileTabSelector = '.profile_tab_container button:text("Clinical Trials")';
    this.paymentsProfileTabSelector = '.profile_tab_container button:text("Payments")';
    this.hcpGraphsProfileTabSelector = '.profile_tab_container button:text("HCP Graphs")';
    this.multimediaProfileTabSelector = '.profile_tab_container button:text("Multimedia")';
    this.medicareInfoProfileTabSelector = '.profile_tab_container button:text("Medicare Info")';
    this.socialMediaProfileTabSelector = '.profile_tab_container button:text("Social Media")';
    this.notesProfileTabSelector = '.profile_tab_container button:text("Notes")';
    this.diagnosisProfileTabSelector = '.profile_tab_container2 button:text("Diagnosis")';
    this.procedureProfileTabSelector = '.profile_tab_container2 button:text("Procedure")';
    this.payerMixProfileTabSelector = '.profile_tab_container2 button:text("Payer Mix")';
    this.referralsProfileTabSelector = '.profile_tab_container2 button:text("Referrals")';
    this.prescriptionsProfileTabSelector = '.profile_tab_container2 button:text("Prescriptions")';

    this.overlayCloseButtonSelector = '[data-test-id="button-close"]';
    //search input options for provider
    this.searchProviderByNameInputSelector = '[placeholder="Enter a name"]';
    this.searchProviderBySpecialtyInputSelector = '[placeholder="Enter a specialty"]';
    this.searchProviderByStateInputSelector = '[placeholder="Enter a state"]';
    this.selectFromListSelector = 'ul > li';

    this.searchButtonSelector = '.css-1sps1mw > .MuiGrid-root > .MuiButtonBase-root';
    //selectors for provider labels in search result
    this.hospitalAffiliationLabelSelector = '.css-ly3v7n';
    this.tagLabelSelector = '.css-1wxaqej p';
    this.publicationLabelSelector = '.customText';
    this.clinicalTrialsLabelSelector = '.customText';
    this.paymentLabelSelector = '.customText';
    this.providerImgSelector = '.MuiCardContent-root img';
    //selectors for provider data in search result
    this.searchResultNameSelector = '.MuiStack-root > h6';
    this.searchResultSpecialtySelector = '.MuiTypography-body2.css-68o8xu';
    this.searchResultStateSelector = '.MuiSvgIcon-root + .MuiTypography-body2';
    this.publicationCountSelector = '[options="[object Object]"]:eq(0) text';
    this.clinicalTrialsCountSelector = '[options="[object Object]"]:eq(1) text';
    this.paymentCountSelector = '[options="[object Object]"]:eq(2) text';
    this.tagSelector = '.css-isbt42 span';
    this.hospitalAffiliationSelector = '.css-1xar93x p';
    this.providerSearchCardSelector = '.MuiCardContent-root';
  }

  async providerHospitalAffiliationLabel() {
    return await this.page.locator(this.providerHospitalAffiliationLabelSelector);
  }

  async providerEducationLabel() {
    return await this.page.locator(this.providerEducationLabelSelector);
  }

  async providerTagLabel() {
    return await this.page.locator(this.providerTagLabelSelector);
  }

  async providerContactLabel() {
    return await this.page.locator(this.providerContactLabelSelector);
  }

  async providerPhoneLabel() {
    return await this.page.locator(this.providerPhoneLabelSelector);
  }

  async providerEmailLabel() {
    return await this.page.locator(this.providerEmailLabelSelector);
  }

  async providerPublicationLabel() {
    return await this.page.locator(this.providerPublicationLabelSelector);
  }

  async providerClinicalTrialsLabel() {
    return await this.page.locator(this.providerClinicalTrialsLabelSelector);
  }

  async providerTotalPaymentLabel() {
    return await this.page.locator(this.providerTotalPaymentLabelSelector);
  }

  async providerNumberOfPaymentsLabel() {
    return await this.page.locator(this.providerNumberOfPaymentsLabelSelector);
  }

  async providerAISuperChargeButton() {
    return await this.page.locator(this.providerAISuperChargeButtonSelector);
  }

  async providerAddToListButton() {
    return await this.page.locator(this.providerAddToListButtonSelector);
  }

  async providerExportToPdfButton() {
    return await this.page.locator(this.providerExportToPdfButtonSelector);
  }

  async providerInteractionTimelineButton() {
    return await this.page.locator(this.providerInteractionTimelineButtonSelector);
  }

  async providerIncorrectInfoReportButton() {
    return await this.page.locator(this.providerIncorrectInfoReportButtonSelector);
  }

  async providerImg() {
    return await this.page.locator(this.providerImgSelector);
  }

  async providerName() {
    return await this.page.locator(this.providerNameSelector);
  }

  async providerSpecialty() {
    return await this.page.locator(this.providerSpecialtySelector);
  }

  async providerSkills() {
    return await this.page.locator(this.providerSkillsSelector);
  }

  async providerLocation() {
    return await this.page.locator(this.providerLocationSelector);
  }

  async providerHospitalAffiliation() {
    return await this.page.locator(this.providerHospitalAffiliationSelector);
  }

  async providerEducation() {
    return await this.page.locator(this.providerEducationSelector);
  }

  async providerPhone() {
    const parentElement = await this.page.locator(this.providerPhoneSelector).locator('..'); // Get the parent element
    return await parentElement.locator('p').nth(1); // Find the second <p> tag (0-based index)
  }

  async providerEmail() {
    const parentElement = await this.page.locator(this.providerEmailSelector).locator('..'); // Get the parent element
    return await parentElement.locator('p').nth(1); // Find the second <p> tag
  }

  async providerTag() {
    const tagElement = await this.page.locator(this.providerTagSelector);
    return await tagElement.locator('span'); // Find the <span> tag within the selected element
  }

  async publicationCount() {
    const parentElement = await this.page.locator(this.providerPublicationCountSelector).locator('..'); // Get the parent element
    return await parentElement.locator('p').nth(0); // Find the first <p> tag
  }

  async clinicalTrialsCount() {
    const parentElement = await this.page.locator(this.providerClinicalTrialsCountSelector).locator('..'); // Get the parent element
    return await parentElement.locator('p').nth(0); // Find the first <p> tag
  }

  async paymentCount() {
    const parentElement = await this.page.locator(this.providerTotalPaymentCountSelector).locator('..'); // Get the parent element
    return await parentElement.locator('p').nth(0); // Find the first <p> tag
  }

  async numberOfPayments() {
    // Get the parent element of the provider number of payments selector
    const parentElement = await this.page.locator(this.providerNumberOfPaymentsSelector).locator('..');

    // Return the first <p> tag within the parent element
    return await parentElement.locator('p').nth(0);
  }
  async overviewProfileTab() {
    return await this.page.locator(this.overviewProfileTabSelector);
  }

  async publicationsProfileTab() {
    return await this.page.locator(this.publicationsProfileTabSelector);
  }

  async clinicalTrialsProfileTab() {
    return await this.page.locator(this.clinicalTrialsProfileTabSelector);
  }

  async paymentsProfileTab() {
    return await this.page.locator(this.paymentsProfileTabSelector);
  }

  async hcpGraphsProfileTab() {
    return await this.page.locator(this.hcpGraphsProfileTabSelector);
  }

  async multimediaProfileTab() {
    return await this.page.locator(this.multimediaProfileTabSelector);
  }

  async medicareInfoProfileTab() {
    return await this.page.locator(this.medicareInfoProfileTabSelector);
  }

  async socialMediaProfileTab() {
    return await this.page.locator(this.socialMediaProfileTabSelector);
  }

  async notesProfileTab() {
    return await this.page.locator(this.notesProfileTabSelector);
  }

  async diagnosisProfileTab() {
    return await this.page.locator(this.diagnosisProfileTabSelector);
  }

  async procedureProfileTab() {
    return await this.page.locator(this.procedureProfileTabSelector);
  }

  async payerMixProfileTab() {
    return await this.page.locator(this.payerMixProfileTabSelector);
  }

  async referralsProfileTab() {
    return await this.page.locator(this.referralsProfileTabSelector);
  }

  async prescriptionsProfileTab() {
    return await this.page.locator(this.prescriptionsProfileTabSelector);
  }

  async overlayCloseButton() {
    return await this.page.locator(this.overlayCloseButtonSelector);
  }

  async searchProviderByNameInput() {
    return;
  }

  async searchProviderBySpecialtyInput() {
    return await this.page.locator(this.searchProviderBySpecialtyInputSelector);
  }

  async searchProviderByStateInput() {
    return;
  }

  async selectFromList(selectOption) {
    return await this.page.locator(`${this.selectFromListSelector}:has-text("${selectOption}")`).first(); // Select the first matching option
  }

  async searchButton() {
    return await this.page.locator(this.searchButtonSelector);
  }

  async searchResultName() {
    return await this.page.locator(this.searchResultNameSelector);
  }

  async searchResultSpecialty() {
    return await this.page.locator(this.searchResultSpecialtySelector).nth(1); // Get the second specialty result
  }

  async searchResultState() {
    return await this.page.locator(this.searchResultStateSelector);
  }

  async firstTag() {
    return await this.page.locator(this.tagSelector).nth(0); // Get the first tag
  }

  async secondTag() {
    return await this.page.locator(this.tagSelector).nth(1); // Get the second tag
  }

  async thirdTag() {
    return await this.page.locator(this.tagSelector).nth(2); // Get the third tag
  }

  async hospitalAffiliation() {
    return await this.page.locator(this.hospitalAffiliationSelector);
  }

  async hospitalAffiliationLabel() {
    return await this.page.locator(this.hospitalAffiliationLabelSelector);
  }

  async tagLabel() {
    return await this.page.locator(this.tagLabelSelector);
  }

  async publicationLabel() {
    return await this.page.locator(this.publicationLabelSelector);
  }

  async clinicalTrialsLabel() {
    return await this.page.locator(this.clinicalTrialsLabelSelector);
  }

  async paymentLabel() {
    return await this.page.locator(this.paymentLabelSelector);
  }

  async providerSearchCard() {
    return await this.page.locator(this.providerSearchCardSelector);
  }

  getNameInputField() {
    return '[placeholder="Enter a name"]'; // Return the selector for the name input field
  }

  getCityInputField() {
    return '[placeholder="Enter a city"]'; // Return the selector for the city input field
  }

  getCountryInputField() {
    return '[placeholder="Enter a country"]'; // Return the selector for the country input field
  }

  async searchProviderUS(data) {
    // Search for a provider
    await this.page.locator(this.searchProviderByNameInputSelector).fill(data.name);
    await this.page.locator(this.searchProviderBySpecialtyInputSelector).fill(data.specialty);
    await this.page.locator(`${this.selectFromListSelector}:has-text("${data.specialty}")`).first().click();
    await this.page.locator(this.searchProviderByStateInputSelector).fill(data.state);
    await this.page.locator(`${this.selectFromListSelector}:has-text("${data.state}")`).first().click();

    await this.page.locator(this.searchButtonSelector).click();

    // Verify Overview info.
    await this.verifySearchInfoUS(data);

    // // Verify Publications info.
    // await this.verifyPublicationInfo(data);

    // Verify Clinical Trials info.
    await this.verifyClinicalInfo(data);

    // Verify Payments info.
    await this.verifyPaymentInfo();

    // Verify HCP Graphs info.
    await this.verifyHCPInfo();

    // Verify Multimedia info.
    await this.verifyMultimediaInfo();

    // // Verify Medicare Info info.
    // await this.verifyMedicareInfo(data);

    // // Verify Notes info.
    // await this.verifyNotesInfo();

    // // Verify Diagnosis info.
    // if (data.name !== 'CHINARA GARRAWAY') {
    //   await this.verifyDiagnosisInfo(); // Verify Diagnosis info

    //   // Verify Procedure info.
    //   await this.verifyProcedureInfo();

    //   // Verify Payer Mix info.
    //   await this.verifyPayerMixInfo();

    //   // Verify Referrals info.
    //   await this.verifyReferralInfo(data);

    //   // Verify Prescriptions info.
    //   await this.verifyPrescriptionInfo();
    // }
  }

  async verifySearchInfoUS(providerData) {
    // Confirming Static Page headings.
    await this.page.locator('h6').filter({ hasText: providerData.name.toUpperCase() }).isVisible();
    await this.page.locator('p').filter({ hasText: providerData.specialty }).nth(1).isVisible();
    await this.page.locator('p').filter({ hasText: providerData.state }).nth(1).isVisible();

    if (providerData.fullName !== 'CHINARA GARRAWAY') {
      const hospitalAffiliationLabel = await this.hospitalAffiliationLabel();
      expect(await hospitalAffiliationLabel.textContent()).toBe('Hospital Affiliation');
      await expect(hospitalAffiliationLabel).toBeVisible();
    }

    await expect(await this.page.locator(this.tagLabelSelector).nth(0)).toHaveText('Tags:');
    await expect(await this.page.locator(this.tagLabelSelector).nth(0)).toBeVisible();

    await expect(await this.page.locator(this.publicationLabelSelector).nth(0)).toHaveText('Publications');
    await expect(await this.page.locator(this.publicationLabelSelector).nth(0)).toBeVisible();

    await expect(await this.page.locator(this.clinicalTrialsLabelSelector).nth(1)).toHaveText('Clinical Trials');
    await expect(await this.page.locator(this.clinicalTrialsLabelSelector).nth(1)).toBeVisible();

    await expect(await this.page.locator(this.paymentLabelSelector).nth(2)).toHaveText('Payments');
    await expect(await this.page.locator(this.paymentLabelSelector).nth(2)).toBeVisible();

    await expect(this.page.locator('text=' + providerData.publications).nth(1)).toBeVisible();
    await expect(this.page.locator('text=' + providerData.clinicalTrials).nth(1)).toBeVisible();
    await expect(this.page.locator('text=' + providerData.paymentCount).nth(1)).toBeVisible();

    await this.page.locator('.MuiCardContent-root').click();
    await this.page.waitForTimeout(4000);

    await expect(this.page.locator('h6').filter({ hasText: providerData.fullName }).first()).toBeVisible({ timeout: 30000 });

    await expect(this.page.locator('p').filter({ hasText: providerData.specialty }).first()).toBeVisible();

    await expect(this.page.locator('p').filter({ hasText: providerData.city }).first()).toBeVisible();

    if (providerData.fullName === 'CHINARA GARRAWAY') {
      await expect(this.page.locator('div').filter({ hasText: 'Hospital Affiliations' })).toHaveCount(0);
      await expect(this.page.locator('div').filter({ hasText: 'Education' })).toHaveCount(0);

      // Click on AI Super Charge
      await this.page.locator('button', { hasText: 'AI Supercharge' }).click();
      await this.page.waitForTimeout(500);

      await expect(this.page.locator('[data-testid="LinkedInIcon"]')).toBeVisible();
      await expect(this.page.locator('div').filter({ hasText: 'Hospital Affiliations' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.hospital1 })).toBeVisible();
    } else if (providerData.fullName === 'GRACE C WRIGHT') {
      await expect(this.page.locator('div').filter({ hasText: 'Hospital Affiliations' })).toBeVisible();
      await expect(this.page.locator('div').filter({ hasText: 'Education' })).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: providerData.hospital1 })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.hospital2 })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.hospital3 })).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: providerData.education })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: 'Contact Information:' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: 'Phone:' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.phoneNo })).toBeVisible();
    } else {
      await expect(await this.page.locator('text="Hospital Affiliations"').nth(0)).toBeVisible();
      await expect(await this.page.locator('text="Education"').nth(0)).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: providerData.hospital1 })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.hospital2 })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.hospital3 })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.hospital4 })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.education })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: 'Contact Information:' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: 'Phone:' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.phoneNo })).toBeVisible();
    }

    if (providerData.fullName === 'PHILIP J MEASE') {
      await expect(this.page.locator('p').filter({ hasText: 'Email:' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.email })).toBeVisible();
    }

    await expect(this.page.locator('button', { hasText: 'AI Supercharge' })).toBeVisible();
    await expect(this.page.locator('button', { hasText: 'Add to List' })).toBeVisible();
    await expect(this.page.locator('button', { hasText: 'Export to PDF' })).toBeVisible();
    await expect(this.page.locator('button', { hasText: 'Interaction Timeline' })).toBeVisible();

    await expect(this.page.locator('p').filter({ hasText: 'Publications' }).nth(1)).toBeVisible();
    await expect(this.page.locator('p').filter({ hasText: 'Clinical Trials' }).nth(0)).toBeVisible();
    await expect(this.page.locator('p').filter({ hasText: 'Total Payments' }).nth(0)).toBeVisible();
    await expect(this.page.locator('p').filter({ hasText: '# of Payments' }).nth(0)).toBeVisible();

    if (providerData.fullName === 'Philip Mease') {
      await expect(this.page.locator('p').filter({ hasText: providerData.publicationsDetail[0].pubCount })).toBeVisible();
    }

    await expect(this.page.locator('p').filter({ hasText: providerData.clinicalTrials })).toBeVisible();
    await expect(this.page.locator('p').filter({ hasText: providerData.totalPayment })).toBeVisible();
    await expect(this.page.locator('p').filter({ hasText: providerData.paymentCount })).toBeVisible();

    await expect(await this.page.locator(this.overviewProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.overviewProfileTabSelector)).toHaveText('Overview');
    await expect(await this.page.locator(this.publicationsProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.publicationsProfileTabSelector)).toHaveText('Publications');
    await expect(await this.page.locator(this.clinicalTrialsProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.clinicalTrialsProfileTabSelector)).toHaveText('Clinical Trials');
    await expect(await this.page.locator(this.paymentsProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.paymentsProfileTabSelector)).toHaveText('Payments');
    await expect(await this.page.locator(this.hcpGraphsProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.hcpGraphsProfileTabSelector)).toHaveText('HCP Graphs');
    await expect(await this.page.locator(this.multimediaProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.multimediaProfileTabSelector)).toHaveText('Multimedia');
    await expect(await this.page.locator(this.medicareInfoProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.medicareInfoProfileTabSelector)).toHaveText('Medicare Info');
    await expect(await this.page.locator(this.socialMediaProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.socialMediaProfileTabSelector)).toHaveText('Social Media');
    await expect(await this.page.locator(this.notesProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.notesProfileTabSelector)).toHaveText('Notes');

    await expect(await this.page.locator(this.diagnosisProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.diagnosisProfileTabSelector)).toHaveText('Diagnosis');
    await expect(await this.page.locator(this.procedureProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.procedureProfileTabSelector)).toHaveText('Procedure');
    await expect(await this.page.locator(this.payerMixProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.payerMixProfileTabSelector)).toHaveText('Payer Mix');
    await expect(await this.page.locator(this.referralsProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.referralsProfileTabSelector)).toHaveText('Referrals');
    await expect(await this.page.locator(this.prescriptionsProfileTabSelector)).toBeVisible();
    await expect(await this.page.locator(this.prescriptionsProfileTabSelector)).toHaveText('Prescriptions');

    if (providerData.fullName == 'CHINARA GARRAWAY') {
      cy.contains('h6', 'Biography').should('be.visible');
      cy.contains('h6', 'Awards, Honors & Recognition').should('be.visible');
      cy.contains('h6', 'Education & Fellowship').should('be.visible');
      cy.contains('h6', 'Research Interests').should('be.visible');
      cy.contains('h6', 'Society Involvement').should('be.visible');
      cy.contains('h6', 'Work Experience').should('be.visible');

      cy.contains('h6', 'Top Associated Conditions').should('not.exist');
      cy.contains('h6', 'Top CoAuthors').should('not.exist');
      cy.contains('h6', 'Professional Memberships').should('not.exist');
      cy.contains('h6', 'Top Journals').should('not.exist');
    }

    if (providerData.fullName == 'PHILIP J MEASE') {
      await expect(this.page.locator('h6', { hasText: 'Top Clinical Trial Connections' })).toBeVisible();
      await expect(this.page.locator('h6', { hasText: 'Education & Training' })).toBeVisible();
      await expect(this.page.locator('h6', { hasText: 'Certification' })).toBeVisible();
      await expect(this.page.locator('h6', { hasText: 'Top Life Science Firms' }).nth(0)).toBeVisible();
      await expect(this.page.locator('h6', { hasText: 'Top Products' })).toBeVisible();
      await expect(this.page.locator('h6', { hasText: 'Awards, Honors & Recognition' })).toBeVisible();
      await expect(this.page.locator('h6', { hasText: 'Professional Memberships' })).toBeVisible();
      await expect(this.page.locator('h6', { hasText: 'Top Journals' })).toBeVisible();
    }
  }

  async verifyPublicationInfo(providerData) {
    const publicationsButton = this.page.locator('button').filter({ hasText: 'Publications' });

    if (providerData.fullName === 'CHINARA GARRAWAY') {
      await expect(publicationsButton).toHaveClass('Mui-disabled');
    } else {
      await publicationsButton.click();

      await expect(this.page.locator('h6').filter({ hasText: 'Summary' })).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: 'Publications' }).nth(2)).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: providerData.publicationsDetail[0].pubCount }).nth(1)).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: 'Journals' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.publicationsDetail[0].journalCount })).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: 'Coauthors' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.publicationsDetail[0].coauthorCount })).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: 'Citation Count' })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.publicationsDetail[0].citationCount })).toBeVisible();

      await expect(this.page.locator('p').filter({ hasText: /H-Index|h-index/ })).toBeVisible();
      await expect(this.page.locator('p').filter({ hasText: providerData.publicationsDetail[0].indexCount })).toBeVisible();

      if (providerData.fullName === 'PHILIP J MEASE') {
        await expect(this.page.locator('h6').filter({ hasText: 'Keywords' })).toBeVisible();
      }

      await expect(this.page.locator('h6').filter({ hasText: 'Frequent Coauthors' })).toBeVisible();
      await expect(this.page.locator('h6').filter({ hasText: 'Frequent Journals' })).toBeVisible();
      await expect(this.page.locator('h6').filter({ hasText: 'Publications Per Year' })).toBeVisible();
      await expect(this.page.locator('h6').filter({ hasText: 'Top Journals' })).toBeVisible();
      await expect(this.page.locator('h4').filter({ hasText: 'Publications' })).toBeVisible();
    }
  }

  async verifyClinicalInfo(providerData) {
    await this.page.pause();

    const clinicalTrialsButton = this.page.locator('button').filter({ hasText: 'Clinical Trials' });
    const specialProviders = [
      'PHILIP J MEASE',
      'GRACE C WRIGHT',
      'HEIDI CRAYTON',
      'Friedemann Paul',
      'Marie A. Scully',
      'Marco Cappa',
      'Rima Nabbout',
      'Gabriel M. Leung',
      'Francesc X. Bosch',
      'Masataka Kuwana',
      'Binita M. Kamath',
      'Chin K. Rhee',
      'Surinder S. Rana',
    ];

    if (specialProviders.includes(providerData.fullName)) {
      await clinicalTrialsButton.click();

      await expect(this.page.locator('h6').filter({ hasText: 'Total Clinical Trials' })).toBeVisible();
      await expect(this.page.locator('h6').filter({ hasText: 'Clinical Trials By Phase' })).toBeVisible();
      await expect(this.page.locator('h6').filter({ hasText: 'Top Conditions' })).toBeVisible();
      await expect(this.page.locator('h6').filter({ hasText: 'Top Life Science Firms' })).toBeVisible();
      await expect(this.page.locator('h6').filter({ hasText: 'Clinical Trials Summary' })).toBeVisible();
    } else {
      await expect(clinicalTrialsButton).toHaveClass('Mui-disabled');
    }
  }

  async verifyPaymentInfo() {
    this.page.locator('button').filter({ hasText: 'Payments' }).click();

    await expect(this.page.locator('h6').filter({ hasText: 'Total Payments Per Year' })).toBeVisible();
    // await expect(this.page.locator('h6').filter({ hasText: 'Payment Breakdown' })).toBeVisible();
    await expect(this.page.locator('h6').filter({ hasText: 'Payment Breakdown By Company' })).toBeVisible();
    await expect(this.page.locator('h6').filter({ hasText: 'Payment Breakdown By Product' })).toBeVisible();
  }

  async verifyHCPInfo() {
    this.page.locator('button').filter({ hasText: 'HCP Graphs' }).click();

    await expect(this.page.locator('h6').filter({ hasText: 'HCP Knowledge Graph ™' })).toBeVisible();
    await expect(this.page.locator('h6').filter({ hasText: 'DocNexus Connections' })).toBeVisible();
  }

  async verifyMultimediaInfo() {
    this.page.locator('button').filter({ hasText: 'Multimedia' }).click();

    await expect(this.page.locator('h6').filter({ hasText: 'Youtube Videos' })).toBeVisible();
    await expect(this.page.locator('h6').filter({ hasText: 'Clinical Assessment and Principles of Management of Psoriatic Arthritis' })).toBeVisible();
    await expect(this.page.locator('h6').filter({ hasText: 'Podcasts' })).toBeVisible();
  }
}
module.exports = SearchPage;
