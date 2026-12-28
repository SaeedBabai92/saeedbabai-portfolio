// Licensed under the MIT License.
// See LICENSE in the project root for license information.
// (c) 2025 Saeed Babai | https://github.com/SaeedBabai92

namespace Portfolio.Contracts.DTOs;

/// <summary>
///     Title and introduction for the portfolio.
/// </summary>
public sealed class SampleDto
{
    /// <summary>
    ///     Gets or sets the headline shown in the hero module.
    /// </summary>
    public string Title { get; set; } = string.Empty;

    /// <summary>
    ///     Gets or sets the supporting message for the hero module.
    /// </summary>
    public string Summary { get; set; } = string.Empty;
}
