// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StorageCRC64Calculator } from "./StorageCRC64Calculator.js";

const MESSAGE_VERSION: number = 1;
const MESSAGE_HEADER_LENGTH: number = 13;
const SEGMENT_HEADER_LENGTH: number = 10;
const FOOTER_LENGTH: number = 8;

enum SMRegion {
  StreamHeader,
  StreamFooter,
  SegmentHeader,
  SegmentFooter,
  SegmentContent,
}

/**
 * An error for data whose CRC64 check fails or can't run. The Node decoding stream passes on every
 * segment but the last before its check, so the download streams of the storage packages fail on
 * this name instead of ending or resuming.
 */
function crc64ValidationError(message: string): Error {
  const error = new Error(message);
  error.name = "StorageCrc64ValidationError";
  return error;
}

export class StructuredMessageDecoding {
  private pushData: (data: any) => any;
  private holdLastSegment: boolean;
  private heldData: Uint8Array[];
  private segmentsCount: number;
  //   private currentState: SMRegion;
  private currentOffset: number;

  private currentDataOffset: number;

  private messageHeaderBuffer: Uint8Array;
  private messageHeaderOffset: number;

  private segmentNumber: number;
  private segmentHeaderOffset: number;
  private segmentHeaderBuffer: Uint8Array;

  private segmentContentOffset: number;
  private segmentContentLength: number;

  private segmentFooterOffset: number;
  private segmentFooterBuffer: Uint8Array;

  private messageFooterOffset: number;
  private messageFooterBuffer: Uint8Array;

  private segmentCrc64: StorageCRC64Calculator;
  private messageCrc64: StorageCRC64Calculator;

  private state: SMRegion;

  /**
   * @param pushData - Receives the decoded content, then `null` at the end of the message.
   * @param holdLastSegment - When `true`, passes the last segment's content on only after its CRC64
   * and the message's CRC64 match, for readers that stop once they have every byte. Defaults to
   * `false`.
   */
  public constructor(pushData: (data: any) => any, holdLastSegment: boolean = false) {
    this.pushData = pushData;
    this.holdLastSegment = holdLastSegment;
    this.heldData = [];
    this.currentOffset = 0;
    this.segmentsCount = 0;

    this.messageHeaderOffset = 0;
    this.messageHeaderBuffer = new Uint8Array(MESSAGE_HEADER_LENGTH);

    this.currentDataOffset = 0;

    this.segmentNumber = 0;
    this.segmentHeaderOffset = 0;
    this.segmentHeaderBuffer = new Uint8Array(SEGMENT_HEADER_LENGTH);

    this.segmentContentOffset = 0;
    this.segmentContentLength = 0;

    this.state = SMRegion.StreamHeader;

    this.segmentFooterOffset = 0;
    this.segmentFooterBuffer = new Uint8Array(FOOTER_LENGTH);

    this.messageFooterOffset = 0;
    this.messageFooterBuffer = new Uint8Array(FOOTER_LENGTH);

    this.segmentCrc64 = new StorageCRC64Calculator();
    this.messageCrc64 = new StorageCRC64Calculator();
  }

  /**
   * Drops the content held back from the last segment, for a message that won't complete.
   */
  public discardHeldData(): void {
    this.heldData = [];
  }

  public sourceDataHandler = (data: Uint8Array): void => {
    this.currentDataOffset = 0;

    if (this.state === SMRegion.StreamHeader) {
      this.parseMessageHeader(data);
    }

    while (this.segmentNumber < this.segmentsCount && this.currentDataOffset < data.length) {
      if (this.state === SMRegion.SegmentHeader) {
        this.parseSegmentHeader(data);
      }

      if (this.state === SMRegion.SegmentContent) {
        this.parseSegmentContent(data);
      }
      if (this.state === SMRegion.SegmentFooter) {
        this.parseSegmentFooter(data);
      }
    }

    if (this.state === SMRegion.StreamFooter) {
      this.parseMessageFooter(data);
    }
  };

  private parseMessageHeader(data: Uint8Array) {
    const length = Math.min(
      MESSAGE_HEADER_LENGTH - this.messageHeaderOffset,
      data.length - this.currentDataOffset,
    );
    this.messageHeaderBuffer.set(
      Uint8Array.prototype.slice.call(
        data,
        this.currentDataOffset,
        this.currentDataOffset + length,
      ),
      this.messageHeaderOffset,
    );

    this.currentDataOffset += length;
    this.messageHeaderOffset += length;
    this.currentOffset += length;

    if (this.messageHeaderOffset === MESSAGE_HEADER_LENGTH) {
      const currentVersion = this.messageHeaderBuffer[0];
      if (currentVersion !== MESSAGE_VERSION) {
        throw new Error("Unexpected message version");
      }

      this.segmentsCount = this.toInt16(
        Uint8Array.prototype.slice.call(this.messageHeaderBuffer, 11, 13),
      );
      this.state = SMRegion.SegmentHeader;
    }
  }

  private parseSegmentHeader(data: Uint8Array) {
    const length = Math.min(
      SEGMENT_HEADER_LENGTH - this.segmentHeaderOffset,
      data.length - this.currentDataOffset,
    );
    this.segmentHeaderBuffer.set(
      Uint8Array.prototype.slice.call(
        data,
        this.currentDataOffset,
        this.currentDataOffset + length,
      ),
      this.segmentHeaderOffset,
    );

    this.currentDataOffset += length;
    this.segmentHeaderOffset += length;
    this.currentOffset += length;

    if (this.segmentHeaderOffset === SEGMENT_HEADER_LENGTH) {
      const currentSegmentNumber = this.toInt16(
        Uint8Array.prototype.slice.call(this.segmentHeaderBuffer, 0, 2),
      );
      if (currentSegmentNumber !== this.segmentNumber + 1) {
        throw new Error("Segment number is unexpected.");
      }

      this.segmentContentLength = this.toInt64(this.segmentHeaderBuffer, 2);
      this.segmentContentOffset = 0;

      this.state = SMRegion.SegmentContent;
    }
  }

  private parseSegmentContent(data: Uint8Array) {
    const length = Math.min(
      this.segmentContentLength - this.segmentContentOffset,
      data.length - this.currentDataOffset,
    );
    const dataToHandle = Uint8Array.prototype.slice.call(
      data,
      this.currentDataOffset,
      this.currentDataOffset + length,
    );
    this.segmentCrc64.append(dataToHandle, length);
    this.messageCrc64.append(dataToHandle, length);

    if (this.holdLastSegment && this.segmentNumber === this.segmentsCount - 1) {
      this.heldData.push(dataToHandle);
    } else {
      this.pushData(dataToHandle);
    }

    this.currentDataOffset += length;
    this.segmentContentOffset += length;
    this.currentOffset += length;

    if (this.segmentContentOffset === this.segmentContentLength) {
      this.state = SMRegion.SegmentFooter;
    }
  }

  private parseSegmentFooter(data: Uint8Array) {
    const length = Math.min(
      FOOTER_LENGTH - this.segmentFooterOffset,
      data.length - this.currentDataOffset,
    );

    this.segmentFooterBuffer.set(
      Uint8Array.prototype.slice.call(
        data,
        this.currentDataOffset,
        this.currentDataOffset + length,
      ),
      this.segmentFooterOffset,
    );

    this.currentDataOffset += length;
    this.segmentFooterOffset += length;
    this.currentOffset += length;

    if (this.segmentFooterOffset === FOOTER_LENGTH) {
      const crc64Result = this.segmentCrc64.final(new Uint8Array([]), 0);
      if (!this.checkCrc64CheckSum(crc64Result, this.segmentFooterBuffer)) {
        throw crc64ValidationError(
          `Segment check sum mismatch, segmentNumber: ${this.segmentNumber}`,
        );
      }

      ++this.segmentNumber;
      if (this.segmentNumber === this.segmentsCount) {
        this.state = SMRegion.StreamFooter;
      } else {
        this.segmentHeaderOffset = 0;
        this.segmentFooterOffset = 0;
        this.segmentCrc64 = new StorageCRC64Calculator();
        this.state = SMRegion.SegmentHeader;
      }
    }
  }

  private parseMessageFooter(data: Uint8Array) {
    const length = Math.min(
      FOOTER_LENGTH - this.messageFooterOffset,
      data.length - this.currentDataOffset,
    );
    this.messageFooterBuffer.set(
      Uint8Array.prototype.slice.call(
        data,
        this.currentDataOffset,
        this.currentDataOffset + length,
      ),
      this.messageFooterOffset,
    );

    this.currentDataOffset += length;
    this.messageFooterOffset += length;
    this.currentOffset += length;

    if (this.messageFooterOffset === FOOTER_LENGTH) {
      const crc64Result = this.messageCrc64.final(new Uint8Array([]), 0);
      if (!this.checkCrc64CheckSum(crc64Result, this.messageFooterBuffer)) {
        throw crc64ValidationError("Check sum mismatch");
      }
      for (const held of this.heldData.splice(0)) {
        this.pushData(held);
      }
      this.pushData(null);
    }
  }

  private toInt64(input: Uint8Array, offset: number): number {
    if (input.length < offset + 8) {
      throw new Error("CRC64 buffer error, something wrong with crc64 calculator");
    }

    const view = new DataView(input.buffer, input.byteOffset + offset, 8);
    return Number(view.getBigUint64(0, true));
  }

  private toInt16(input: Uint8Array): number {
    if (input.length !== 2) {
      throw new Error("CRC64 buffer error, something wrong with crc64 calculator");
    }

    return input[0] + input[1] * 256;
  }

  private checkCrc64CheckSum(first: Uint8Array, second: Uint8Array): boolean {
    if (first.length !== 8 || second.length !== 8) {
      throw crc64ValidationError("CRC64 buffer error, something wrong with crc64 calculator");
    }

    for (let index = 0; index < 8; ++index) {
      if (first[index] !== second[index]) {
        return false;
      }
    }

    return true;
  }
}
