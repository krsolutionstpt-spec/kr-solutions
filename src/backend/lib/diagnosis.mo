import Types "../types/common";
import Text "mo:core/Text";
import Char "mo:core/Char";

module {
  public type DiagnosisResult = Types.DiagnosisResult;

  // Build the Gemini API request body JSON for a given symptom
  public func buildPrompt(symptom : Text) : Text {
    let escapedSymptom = escapeJson(symptom);
    let promptText = "You are an expert IT technician at KR Solutions in Tirupati. A customer has described an IT issue: \\\"" # escapedSymptom # "\\\". Analyze the issue and provide a structured JSON response with the following keys: - \\\"probable_cause\\\": A short, user-friendly explanation of what might be wrong (max 2 sentences). - \\\"immediate_advice\\\": One or two quick troubleshooting or safety steps the user should take right now. - \\\"category\\\": Choose EXACTLY ONE from this list: \\\"Desktop Repair\\\", \\\"Laptop Repair\\\", \\\"Printer Service\\\", \\\"CCTV Installation\\\", \\\"Networking\\\", \\\"UPS / Battery\\\", \\\"Other\\\". Respond ONLY with valid JSON.";
    "{\"contents\":[{\"parts\":[{\"text\":\"" # promptText # "\"}]}],\"generationConfig\":{\"responseMimeType\":\"application/json\"}}";
  };

  // Escape special characters for JSON string embedding using char codes
  private func escapeJson(s : Text) : Text {
    var result = "";
    for (c in s.chars()) {
      let code = c.toNat32();
      if (code == 34) { result #= "\\\"" }
      else if (code == 92) { result #= "\\\\" }
      else if (code == 10) { result #= "\\n" }
      else if (code == 13) { result #= "\\r" }
      else if (code == 9) { result #= "\\t" }
      else { result #= Text.fromChar(c) };
    };
    result;
  };

  // Parse a JSON text response from Gemini into DiagnosisResult
  // Falls back to a default error result on parse failure
  public func parseGeminiResponse(json : Text, _symptom : Text) : DiagnosisResult {
    // Extract the inner JSON text from Gemini envelope: candidates[0].content.parts[0].text
    let innerOpt = extractTextContent(json);
    switch (innerOpt) {
      case null { errorResult() };
      case (?inner) {
        let cause = extractJsonField(inner, "probable_cause");
        let advice = extractJsonField(inner, "immediate_advice");
        let category = extractJsonField(inner, "category");
        switch (cause, advice, category) {
          case (?c, ?a, ?cat) {
            { probable_cause = c; immediate_advice = a; category = cat };
          };
          case _ { errorResult() };
        };
      };
    };
  };

  // Return a default error DiagnosisResult
  public func errorResult() : DiagnosisResult {
    {
      probable_cause = "Unable to diagnose at this time.";
      immediate_advice = "Please describe your issue directly in the booking form below.";
      category = "Other";
    };
  };

  // Extract the "text" field value from Gemini's response envelope
  private func extractTextContent(json : Text) : ?Text {
    let marker = "\"text\":\"";
    let parts = json.split(#text marker);
    ignore parts.next(); // skip before first marker
    switch (parts.next()) {
      case null { null };
      case (?after) { ?extractUntilEndQuote(after) };
    };
  };

  // Extract content up to the first unescaped closing double-quote (char code 34)
  private func extractUntilEndQuote(s : Text) : Text {
    var result = "";
    var prevBackslash = false;
    var done = false;
    for (c in s.chars()) {
      if (not done) {
        let code = c.toNat32();
        if (prevBackslash) {
          if (code == 34) { result #= "\"" }        // \"  -> "
          else if (code == 110) { result #= "\n" }  // \n  -> newline (char 'n' = 110)
          else if (code == 114) { result #= "\r" }  // \r
          else if (code == 116) { result #= "\t" }  // \t
          else if (code == 92) { result #= "\\" }   // \\  -> \
          else { result #= "\\" # Text.fromChar(c) };
          prevBackslash := false;
        } else if (code == 92) {    // backslash
          prevBackslash := true;
        } else if (code == 34) {    // closing double-quote
          done := true;
        } else {
          result #= Text.fromChar(c);
        };
      };
    };
    result;
  };

  // Extract a JSON string field value by key name
  private func extractJsonField(json : Text, key : Text) : ?Text {
    let marker = "\"" # key # "\":\"";
    let parts = json.split(#text marker);
    ignore parts.next();
    switch (parts.next()) {
      case null { null };
      case (?after) { ?extractUntilEndQuote(after) };
    };
  };
};
