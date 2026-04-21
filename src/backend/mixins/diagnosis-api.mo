import Types "../types/common";
import DiagnosisLib "../lib/diagnosis";
import OutCall "mo:caffeineai-http-outcalls/outcall";

mixin () {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Calls Gemini AI with the symptom text and returns a structured DiagnosisResult
  public func diagnoseProblem(symptom : Text) : async Types.DiagnosisResult {
    let url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=";
    let body = DiagnosisLib.buildPrompt(symptom);
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" }
    ];
    try {
      let responseText = await OutCall.httpPostRequest(url, headers, body, transform);
      DiagnosisLib.parseGeminiResponse(responseText, symptom);
    } catch (_) {
      DiagnosisLib.errorResult();
    };
  };
};
