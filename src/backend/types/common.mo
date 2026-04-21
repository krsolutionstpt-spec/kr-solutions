module {
  // Result of an AI diagnosis request
  public type DiagnosisResult = {
    probable_cause : Text;
    immediate_advice : Text;
    category : Text;
  };
};
